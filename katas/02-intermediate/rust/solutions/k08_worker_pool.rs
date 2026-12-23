// API: tokio mpsc · Arc<Mutex<Receiver>> (tokio's Mutex) · tokio::spawn · drop(sender) to say "no more jobs"
use std::sync::Arc;
use std::time::Duration;
use tokio::sync::{Mutex, mpsc};
use tokio::time::sleep;

// given
pub async fn process(job: u64) -> u64 {
    sleep(Duration::from_millis(100)).await;
    job * 2
}

/// All the workers share one Receiver.
pub type Jobs = Arc<Mutex<mpsc::Receiver<u64>>>;

/// Takes the next job. Hold the lock only for recv, NOT during the work.
/// None when the channel is closed and empty.
pub async fn next_job(jobs: &Jobs) -> Option<u64> {
    jobs.lock().await.recv().await
}

/// Until there are no more jobs: take one, process it, and send the result.
pub async fn worker(jobs: Jobs, results: mpsc::Sender<u64>) {
    while let Some(job) = next_job(&jobs).await {
        if results.send(process(job).await).await.is_err() {
            break; // nobody wants the results anymore
        }
    }
}

/// Processes all the jobs with `workers` tasks, and returns the sorted results.
///  1. create the two channels, and spawn the workers
///  2. drop the last results Sender that you still have, or the end never comes
///  3. send the jobs from another task, so a full channel cannot block you
///  4. receive until the results channel closes
pub async fn run_pool(jobs: Vec<u64>, workers: usize) -> Vec<u64> {
    let (job_tx, job_rx) = mpsc::channel(1);
    let (result_tx, mut result_rx) = mpsc::channel(1);
    let job_rx = Arc::new(Mutex::new(job_rx));
    for _ in 0..workers {
        tokio::spawn(worker(Arc::clone(&job_rx), result_tx.clone()));
    }
    drop(result_tx);
    tokio::spawn(async move {
        for job in jobs {
            if job_tx.send(job).await.is_err() {
                break;
            }
        }
    });
    let mut results = Vec::new();
    while let Some(result) = result_rx.recv().await {
        results.push(result);
    }
    results.sort();
    results
}
