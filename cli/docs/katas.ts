const NODE = "https://nodejs.org/api/";
const REACT = "https://react.dev/";
const RUST = "https://doc.rust-lang.org/std/";
const BOOK = "https://doc.rust-lang.org/book/";
const TOKIO = "https://tokio.rs/tokio/tutorial";
const TOKIO_API = "https://docs.rs/tokio/latest/tokio/";
const POSTGRES = "https://www.postgresql.org/docs/current/";
const EFFECT = "https://effect.website/docs/";
const MDN = "https://developer.mozilla.org/en-US/docs/Web/";

export const DOCS: Record<string, [link: string, apis: string]> = {
  "01-basics/node/01-path": [
    `${NODE}path.html`,
    "path.extname · path.basename · path.dirname · path.join · path.resolve · path.relative · path.parse · path.format · path.sep",
  ],
  "01-basics/node/02-fs": [
    `${NODE}fs.html`,
    "fs.readFile · fs.writeFile · fs.appendFile · fs.mkdir · fs.readdir · fs.stat · fs.access · fs.rm · error.code",
  ],
  "01-basics/node/03-url": [
    `${NODE}url.html`,
    "new URL · URL.canParse · url.searchParams · fileURLToPath · pathToFileURL",
  ],
  "01-basics/node/04-buffer": [
    `${NODE}buffer.html`,
    "Buffer.from · Buffer.alloc · Buffer.concat · Buffer.byteLength · buffer.toString · buffer.subarray · buffer.writeUInt32BE",
  ],
  "01-basics/node/05-events": [
    `${NODE}events.html`,
    "EventEmitter · emitter.once · emitter.off · emitter.listenerCount · events.once · The error event",
  ],
  "01-basics/node/06-process-os": [
    `${NODE}process.html`,
    "process.env · process.cwd · process.memoryUsage · os.homedir · os.availableParallelism · util.parseArgs · performance.now",
  ],
  "01-basics/node/07-util": [
    `${NODE}util.html`,
    "util.promisify · util.inspect · util.format · util.isDeepStrictEqual · util.stripVTControlCharacters",
  ],
  "01-basics/node/08-timers-abort": [
    `${NODE}timers.html`,
    "timers/promises · setInterval (promises) · AbortController · AbortSignal.timeout · Promise.withResolvers",
  ],
  "01-basics/node/09-streams": [
    `${NODE}stream.html`,
    "Readable.from · Transform · pipeline · fs.createReadStream · fs.createWriteStream · for await",
  ],
  "01-basics/node/10-readline": [
    `${NODE}readline.html`,
    "readline.createInterface · for await · fs.createReadStream",
  ],
  "01-basics/node/11-zlib": [
    `${NODE}zlib.html`,
    "zlib.gzip · util.promisify · zlib.createGzip · pipeline",
  ],
  "01-basics/node/12-crypto": [
    `${NODE}crypto.html`,
    "crypto.createHash · crypto.createHmac · crypto.randomBytes · crypto.randomUUID · crypto.timingSafeEqual · crypto.scrypt",
  ],
  "01-basics/node/13-http": [
    `${NODE}http.html`,
    "http.createServer · req.method and req.url · Reading a body · res.writeHead · res.end",
  ],
  "01-basics/node/14-child-process": [
    `${NODE}child_process.html`,
    "execFile · util.promisify · spawn · fork · events.once",
  ],
  "01-basics/node/15-worker-threads": [
    `${NODE}worker_threads.html`,
    "new Worker · structuredClone · SharedArrayBuffer · Atomics",
  ],
  "01-basics/node/16-async-context": [`${NODE}async_context.html`, "AsyncLocalStorage"],
  "01-basics/node/17-net": [
    `${NODE}net.html`,
    "net.createServer · net.connect · socket.pipe · socket.end · for await · TCP has no messages",
  ],

  "01-basics/react/01-jsx": [
    `${REACT}learn/describing-the-ui`,
    "Components · Props · Expressions in JSX · className · Conditions · Lists and key",
  ],
  "01-basics/react/02-props": [
    `${REACT}learn/passing-props-to-a-component`,
    "Default values · children · Rest props · JSX as a prop",
  ],
  "01-basics/react/03-use-state": [
    `${REACT}reference/react/useState`,
    "useState · setState with a function · onClick and onChange",
  ],
  "01-basics/react/04-immutable-state": [
    `${REACT}learn/updating-arrays-in-state`,
    "Immutable arrays · Immutable objects · Change one item",
  ],
  "01-basics/react/05-events-forms": [
    `${REACT}learn/responding-to-events`,
    "onSubmit · FormData · event.key · event.stopPropagation · checked",
  ],
  "01-basics/react/06-derive-and-lift": [
    `${REACT}learn/sharing-state-between-components`,
    "Computed values · Lift the state up · Reset with key",
  ],
  "01-basics/react/07-use-effect": [
    `${REACT}reference/react/useEffect`,
    "useEffect · Effect cleanup",
  ],
  "01-basics/react/08-use-ref": [
    `${REACT}reference/react/useRef`,
    "useRef · The ref prop · useEffect",
  ],
  "01-basics/react/09-fetch-data": [
    `${REACT}reference/react/useEffect#fetching-data-with-effects`,
    "Loading, error, data · Ignore old answers · AbortController · Effect cleanup",
  ],
  "01-basics/react/10-custom-hooks": [
    `${REACT}learn/reusing-logic-with-custom-hooks`,
    "Custom hooks · Rules of hooks · Effect cleanup · useRef",
  ],
  "01-basics/react/11-use-reducer": [
    `${REACT}reference/react/useReducer`,
    "useReducer · Reducer · Immutable arrays",
  ],
  "01-basics/react/12-context": [
    `${REACT}reference/react/useContext`,
    "createContext · Context provider · useContext",
  ],
  "01-basics/react/13-memo": [`${REACT}reference/react/memo`, "memo · useMemo · useCallback"],
  "01-basics/react/14-suspense-errors": [
    `${REACT}reference/react/Suspense`,
    "use · Suspense · Error boundary · lazy",
  ],
  "01-basics/react/15-actions": [
    `${REACT}reference/react/useActionState`,
    "Form actions · useActionState · useFormStatus · useOptimistic · useTransition",
  ],
  "01-basics/react/16-more-hooks": [
    `${REACT}reference/react/hooks`,
    "useId · createPortal · useSyncExternalStore · useDeferredValue",
  ],

  "01-basics/web/01-dom": [
    `${MDN}API/Document_Object_Model`,
    "querySelectorAll · createElement · textContent · append and replaceChildren · classList · closest · dataset",
  ],
  "01-basics/web/02-events": [
    `${MDN}API/EventTarget/addEventListener`,
    "addEventListener · once · event.target · event.preventDefault · new CustomEvent",
  ],
  "01-basics/web/03-forms": [
    `${MDN}API/FormData`,
    "new FormData · form.elements · input.validity · checkValidity · setCustomValidity",
  ],
  "01-basics/web/04-storage": [
    `${MDN}API/Web_Storage_API`,
    "localStorage · JSON · The storage event",
  ],
  "01-basics/web/05-history": [
    `${MDN}API/History_API`,
    "location · history.pushState · history.replaceState · history.state · The popstate event · new URL",
  ],
  "01-basics/web/06-mutation-observer": [
    `${MDN}API/MutationObserver`,
    "new MutationObserver · observer.observe · observer.disconnect · mutation.addedNodes",
  ],
  "01-basics/web/07-custom-elements": [
    `${MDN}API/Web_components/Using_custom_elements`,
    "customElements · connectedCallback · attributeChangedCallback · setInterval",
  ],
  "01-basics/web/08-request-response": [
    `${MDN}API/Response`,
    "new Request · new Response · Response.json · Headers · Reading a response",
  ],
  "01-basics/web/09-fetch": [
    `${MDN}API/Fetch_API/Using_Fetch`,
    "fetch · response.ok · AbortSignal.timeout · response.body · Reading a response",
  ],
  "01-basics/web/10-url-pattern": [
    `${MDN}API/URL_Pattern_API`,
    "new URLPattern · pattern.test · pattern.exec · Groups in a pattern",
  ],
  "01-basics/web/11-websocket": [
    `${MDN}API/WebSocket`,
    "new WebSocket · socket.send · The message event · socket.close · JSON",
  ],
  "01-basics/web/12-blob-file": [
    `${MDN}API/Blob`,
    "new Blob · new File · blob.slice · Reading a blob · bytes.toBase64 · URL.createObjectURL",
  ],
  "01-basics/web/13-encoding": [
    `${MDN}API/Encoding_API`,
    "TextEncoder · TextDecoder · bytes.toBase64 · encodeURIComponent",
  ],
  "01-basics/web/14-web-streams": [
    `${MDN}API/Streams_API`,
    "new ReadableStream · Reading a stream · new TransformStream · stream.pipeThrough · TextDecoderStream · CompressionStream · Reading a blob",
  ],
  "01-basics/web/15-web-crypto": [
    `${MDN}API/Web_Crypto_API`,
    "crypto.getRandomValues · crypto.subtle.digest · crypto.subtle.importKey · crypto.subtle.verify · crypto.subtle.encrypt · TextEncoder · TextDecoder · bytes.toHex",
  ],
  "01-basics/web/16-messages": [
    `${MDN}API/Channel_Messaging_API`,
    "structuredClone · new MessageChannel · new BroadcastChannel",
  ],

  "01-basics/effect/01-create-run": [
    `${EFFECT}getting-started/creating-effects/`,
    "Effect.succeed · Effect.fail · Effect.sync · Effect.try · Effect.promise · Effect.tryPromise · Effect.runSync · Effect.runPromise",
  ],
  "01-basics/effect/02-transform": [
    `${EFFECT}getting-started/building-pipelines/`,
    "pipe · Effect.map · Effect.flatMap · Effect.andThen · Effect.tap · Effect.as · Effect.zip · Effect.zipWith",
  ],
  "01-basics/effect/03-gen": [
    `${EFFECT}getting-started/using-generators/`,
    "Effect.gen · yield* · Fail in a generator · Loops in a generator",
  ],
  "01-basics/effect/04-errors": [
    `${EFFECT}error-management/expected-errors/`,
    "Data.TaggedError · Effect.catch · Effect.catchTag · Effect.catchTags · Effect.mapError · Effect.orElseSucceed · Effect.match",
  ],
  "01-basics/effect/05-option-result": [
    `${EFFECT}data-types/option/`,
    "Option.fromNullishOr · Option.map · Option.getOrElse · Option.match · Result.succeed and fail · Result.match · Effect.result · Effect.fromOption",
  ],
  "01-basics/effect/06-exit-cause": [
    `${EFFECT}error-management/unexpected-errors/`,
    "Effect.die · Effect.orDie · Effect.exit · Effect.catchDefect · Effect.runPromiseExit · Exit.isSuccess · Cause.hasFails · Cause.findErrorOption",
  ],
  "01-basics/effect/07-all-foreach": [
    `${EFFECT}concurrency/basic-concurrency/`,
    'Effect.all · Effect.forEach · concurrency · mode: "result" · Effect.partition · Effect.firstSuccessOf',
  ],
  "01-basics/effect/08-services": [
    `${EFFECT}requirements-management/services/`,
    "Context.Service · yield* Service · Service.of · Effect.provideService",
  ],
  "01-basics/effect/09-layers": [
    `${EFFECT}requirements-management/layers/`,
    "Layer.succeed · Layer.effect · Layer.provide · Layer.provideMerge · Effect.provide · Context.Reference",
  ],
  "01-basics/effect/10-resources": [
    `${EFFECT}resource-management/scope/`,
    "Effect.ensuring · Effect.acquireRelease · Effect.scoped · Effect.addFinalizer · Effect.acquireUseRelease · Effect.onExit",
  ],
  "01-basics/effect/11-ref": [
    `${EFFECT}state-management/ref/`,
    "Ref.make · Ref.get and set · Ref.update · Ref.updateAndGet · Ref.getAndUpdate · Ref.getAndSet · Ref.modify",
  ],
  "01-basics/effect/12-fibers": [
    `${EFFECT}concurrency/fibers/`,
    "Effect.forkChild · Fiber.join · Fiber.interrupt · Effect.sleep · Effect.race · Deferred",
  ],
  "01-basics/effect/13-time": [
    `${EFFECT}error-management/timing-out/`,
    "Duration · Effect.sleep · Effect.delay · Effect.timeout · Effect.timeoutOption · Effect.timed",
  ],
  "01-basics/effect/14-retry-repeat": [
    `${EFFECT}error-management/retrying/`,
    "Effect.retry · Retry options · Schedule.exponential · Effect.repeat · Schedule.recurs · Schedule.spaced",
  ],
  "01-basics/effect/15-schema": [
    `${EFFECT}schema/introduction/`,
    "Schema.Struct · Schema.decodeUnknownSync · Schema.decodeUnknownOption · Schema.decodeUnknownEffect · Schema.is · Schema.Literals · Schema.Array · Schema.check · Schema.FiniteFromString · Schema.encodeSync",
  ],
  "01-basics/effect/16-stream": [
    `${EFFECT}stream/introduction/`,
    "Stream.fromIterable · Stream.runCollect · Stream.map and filter · Stream.iterate · Stream.take · Stream.runFold · Stream.mapEffect · Stream.splitLines",
  ],

  "01-basics/rust/s01_strings": [
    `${RUST}primitive.str.html`,
    "to_uppercase · split_whitespace · chars · rev · collect · split_once · strip_prefix · len",
  ],
  "01-basics/rust/s02_option": [
    `${RUST}option/enum.Option.html`,
    "unwrap_or · and_then · Option::filter · Option::take · as_deref · ok_or · parse",
  ],
  "01-basics/rust/s03_result": [
    `${RUST}result/enum.Result.html`,
    "map_err · The ? operator · From and Into · ok_or · Collect into a Result",
  ],
  "01-basics/rust/s04_vec": [
    `${RUST}vec/struct.Vec.html`,
    "sort_by · sort_by_key · truncate · retain · dedup · windows · chunks · binary_search · drain · first and last",
  ],
  "01-basics/rust/s05_iterators": [
    `${RUST}iter/trait.Iterator.html`,
    "filter · map · sum · enumerate · zip · fold · partition · position · any and all · flat_map · take_while · max_by_key",
  ],
  "01-basics/rust/s06_maps": [
    `${RUST}collections/struct.HashMap.html`,
    "HashMap::entry · or_default · HashMap::get · HashSet · BTreeMap",
  ],
  "01-basics/rust/s07_traits": [
    `${BOOK}ch10-02-traits.html`,
    "Display · Default · From and Into · FromStr · Iterator · write! and writeln! · from_str_radix",
  ],
  "01-basics/rust/s08_ownership": [
    `${BOOK}ch04-00-understanding-ownership.html`,
    "&mut · mem::take, replace, swap · Cow · Lifetimes",
  ],
  "01-basics/rust/s09_smart_pointers": [
    `${BOOK}ch15-00-smart-pointers.html`,
    "Box · Rc · RefCell · Weak",
  ],
  "01-basics/rust/s10_path_fs": [
    `${RUST}path/struct.Path.html`,
    "Path · Path::join · fs::read_to_string · fs::create_dir_all · fs::read_dir · fs::metadata",
  ],
  "01-basics/rust/s11_io": [
    `${RUST}io/index.html`,
    "BufRead · Read · Write · write! and writeln! · BufReader · impl Trait arguments",
  ],
  "01-basics/rust/s12_process_time": [
    `${RUST}process/struct.Command.html`,
    "env::var · Command · Duration · Instant",
  ],
  "01-basics/rust/s13_matching": [
    `${BOOK}ch19-00-patterns.html`,
    "match · Slice patterns · matches! · if let · let else",
  ],
  "01-basics/rust/s14_queues": [`${RUST}collections/index.html`, "VecDeque · BinaryHeap · Reverse"],
  "01-basics/rust/c01_threads": [
    `${RUST}thread/index.html`,
    "thread::spawn · JoinHandle::join · thread::scope",
  ],
  "01-basics/rust/c02_channels": [
    `${RUST}sync/mpsc/index.html`,
    "mpsc::channel · Receiver · try_recv and recv_timeout",
  ],
  "01-basics/rust/c03_shared_state": [`${BOOK}ch16-03-shared-state.html`, "Arc · Mutex · RwLock"],
  "01-basics/rust/c04_atomics": [
    `${RUST}sync/atomic/index.html`,
    "Atomics · Ordering · LazyLock · OnceLock",
  ],
  "01-basics/rust/c05_condvar": [
    `${RUST}sync/struct.Condvar.html`,
    "Condvar · wait_timeout_while · notify_all · Mutex",
  ],
  "01-basics/rust/c06_mini_runtime": [
    `${RUST}future/trait.Future.html`,
    "Future::poll · Waker · Wake · pin! · thread::park",
  ],
  "01-basics/rust/t01_tasks": [
    `${TOKIO}/spawning`,
    "async and await · tokio::join! · tokio::spawn · time::sleep",
  ],
  "01-basics/rust/t02_time": [
    `${TOKIO_API}time/index.html`,
    "time::timeout · tokio::select! · time::interval · time::sleep",
  ],
  "01-basics/rust/t03_channels": [
    `${TOKIO}/channels`,
    "sync::mpsc · sync::oneshot · Actor · tokio::spawn",
  ],
  "01-basics/rust/t04_limits": [
    `${TOKIO_API}task/struct.JoinSet.html`,
    "JoinSet · Semaphore · Arc",
  ],
  "01-basics/rust/t05_shutdown": [
    "https://tokio.rs/tokio/topics/shutdown",
    "tokio::select! · sync::watch · sync::broadcast · sync::Notify",
  ],
  "01-basics/rust/t06_blocking": [
    `${TOKIO_API}task/index.html`,
    "spawn_blocking · yield_now · Which Mutex",
  ],
  "01-basics/rust/t07_io": [
    `${TOKIO}/io`,
    "tokio::fs · AsyncReadExt · AsyncWriteExt · AsyncBufReadExt · io::copy",
  ],
  "01-basics/rust/t08_tcp": [
    `${TOKIO_API}net/index.html`,
    "TcpListener · TcpStream · io::copy · shutdown · tokio::spawn",
  ],

  "02-intermediate/node/01-retry": [
    `${NODE}timers.html`,
    "Retry loop · Exponential backoff · timers/promises · signal.throwIfAborted",
  ],
  "02-intermediate/node/02-concurrency-limit": [
    `${MDN}JavaScript/Reference/Global_Objects/Promise`,
    "Promise.all · Promise.allSettled · array.entries · Array.from({ length })",
  ],
  "02-intermediate/node/03-ttl-cache": [
    `${MDN}JavaScript/Reference/Global_Objects/Map`,
    "Map · Date.now · Sharing a promise",
  ],
  "02-intermediate/node/04-router": [
    `${NODE}http.html`,
    "string.split · string.startsWith · decodeURIComponent · new URL · http.createServer · res.writeHead",
  ],
  "02-intermediate/node/05-middleware": [
    "https://koajs.com/#cascading",
    "Middleware · promise.then and catch",
  ],
  "02-intermediate/node/06-csv-stream": [
    `${NODE}readline.html`,
    "async function* · readline.createInterface · for await · pipeline · fs.createWriteStream",
  ],
  "02-intermediate/node/07-graceful-shutdown": [
    `${NODE}http.html#serverclosecallback`,
    "process.on(signal) · server.close · server.closeAllConnections · events.once · Promise.race · timers/promises",
  ],
  "02-intermediate/node/08-job-queue": [
    `${NODE}events.html`,
    "EventEmitter · events.once · promise.then and catch · array.push and shift",
  ],

  "02-intermediate/react/01-search": [
    `${REACT}learn/synchronizing-with-effects`,
    "Debounce · Effect cleanup · AbortController · Loading, error, data",
  ],
  "02-intermediate/react/02-pagination": [
    `${REACT}learn/choosing-the-state-structure`,
    "Computed values · Hook and component · Custom hooks · array.slice",
  ],
  "02-intermediate/react/03-form-validation": [
    `${REACT}reference/react-dom/components/input`,
    'Computed values · onSubmit · aria-invalid · role="alert"',
  ],
  "02-intermediate/react/04-modal": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
    "createPortal · Accessible modal · useId · document.activeElement · tabIndex · event.key · Effect cleanup",
  ],
  "02-intermediate/react/05-compound-tabs": [
    "https://www.w3.org/WAI/ARIA/apg/patterns/tabs/",
    "Compound components · createContext · Context provider · useContext · useState",
  ],
  "02-intermediate/react/06-query-cache": [
    `${REACT}learn/reusing-logic-with-custom-hooks`,
    "Map · Render again by hand · createContext · useContext · useEffect · Effect cleanup",
  ],
  "02-intermediate/react/07-toasts": [
    `${REACT}reference/react/useContext`,
    'createContext · useContext · useRef · useCallback · role="status"',
  ],
  "02-intermediate/react/08-undo-redo": [
    `${REACT}reference/react/useReducer`,
    "Past, present, future · useReducer · Reducer · array.at · array.slice",
  ],

  "02-intermediate/rust/k01_newtype": [
    `${RUST}convert/trait.TryFrom.html`,
    "Newtype · TryFrom · Enum of errors · Display · split_once",
  ],
  "02-intermediate/rust/k02_builder": [
    "https://rust-unofficial.github.io/patterns/patterns/creational/builder.html",
    "Builder · impl Into<String> · Default · ok_or",
  ],
  "02-intermediate/rust/k03_app_error": [
    `${RUST}error/trait.Error.html`,
    "Error trait · Display · From and Into · map_err · The ? operator · enumerate",
  ],
  "02-intermediate/rust/k04_state_machine": [
    `${BOOK}ch06-01-defining-an-enum.html`,
    "Enum with data · Methods that take self · match on a tuple",
  ],
  "02-intermediate/rust/k05_dependency_injection": [
    `${BOOK}ch18-02-trait-objects.html`,
    "Trait · Generics or dyn · VecDeque · RefCell",
  ],
  "02-intermediate/rust/k06_mini_cli": [
    `${BOOK}ch12-00-an-io-project.html`,
    "Slice patterns · impl Trait arguments · BufRead · write! and writeln!",
  ],
  "02-intermediate/rust/k07_shared_cache": [
    `${RUST}sync/struct.OnceLock.html`,
    "Clone with an Arc inside · Mutex · or_default · OnceLock · Atomics",
  ],
  "02-intermediate/rust/k08_worker_pool": [
    `${TOKIO}/channels`,
    "sync::mpsc · Shared receiver · tokio::spawn · drop(sender) · sync::oneshot",
  ],

  "03-advanced/node/i01-event-loop": [
    "https://nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick",
    "Event loop order · Event loop phases · await and microtasks · CommonJS or ES module",
  ],
  "03-advanced/node/i02-backpressure": [
    "https://nodejs.org/en/learn/modules/backpressuring-in-streams",
    "writable.write · The drain event · writable.end · writable.writableLength",
  ],
  "03-advanced/node/i03-buffer-memory": [
    `${NODE}buffer.html`,
    "StringDecoder · buffer.buffer · buffer.subarray · Copy or view · Buffer.alloc",
  ],
  "03-advanced/node/i04-mini-require": [
    `${NODE}modules.html`,
    "fs.statSync · fs.readFileSync · JSON.parse · new Function · Module cache · path.resolve · path.dirname",
  ],
  "03-advanced/node/i05-dont-block": [
    "https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop",
    "crypto.pbkdf2 · Promise.all · setImmediate (promises)",
  ],

  "03-advanced/react/r01-jsx": [
    `${REACT}reference/react/createElement`,
    "React elements · Symbol.for · typeof · Array.isArray",
  ],
  "03-advanced/react/r02-use-state": [
    `${REACT}learn/queueing-a-series-of-state-updates`,
    "Hooks are slots · State is a queue · Closures · typeof",
  ],
  "03-advanced/react/r03-use-memo": [
    `${REACT}reference/react/useMemo`,
    "Object.is · array.every · Stable references · Hooks are slots",
  ],
  "03-advanced/react/r04-lanes": [
    `${MDN}JavaScript/Guide/Expressions_and_operators#bitwise_operators`,
    "Bit masks · Binary operators · -x and the lowest bit",
  ],
  "03-advanced/react/r05-work-loop": [
    `${REACT}learn/render-and-commit`,
    "Fiber · Walk without recursion · Flags that move up · Binary operators",
  ],
  "03-advanced/react/r06-keys": [
    `${REACT}learn/rendering-lists`,
    "Set · Index of each key · Why not the index",
  ],
  "03-advanced/react/r07-suspense": [
    `${REACT}reference/react/Suspense`,
    "throw a promise · WeakMap · promise.then",
  ],

  "03-advanced/postgres/p01_wire_protocol": [
    `${POSTGRES}protocol-message-formats.html`,
    "to_be_bytes · from_be_bytes · extend_from_slice · split_first · slice.get · The ? operator",
  ],
  "03-advanced/postgres/p02_storage": [
    `${POSTGRES}storage-page-layout.html`,
    "strip_prefix · split_once · parse · next_multiple_of · fold",
  ],
  "03-advanced/postgres/p03_mvcc": [
    `${POSTGRES}mvcc-intro.html`,
    "split · filter · map · collect · contains · first and last",
  ],
  "03-advanced/postgres/p04_shared_buffers": [
    `${POSTGRES}runtime-config-resource.html`,
    "iter_mut and find · Circular index · min",
  ],
  "03-advanced/postgres/p05_wal": [
    `${POSTGRES}wal-intro.html`,
    "split_once · from_str_radix · Shifts · Hexadecimal format · filter · HashMap::insert",
  ],
  "03-advanced/postgres/p06_indexes": [
    `${POSTGRES}btree.html`,
    "binary_search_by · partition_point · cmp · take_while",
  ],
  "03-advanced/postgres/p07_locks": [
    `${POSTGRES}explicit-locking.html`,
    "HashMap::get · matches! · Compare enums · while let · sort",
  ],
  "03-advanced/postgres/p08_pool": [
    `${RUST}sync/struct.Mutex.html`,
    "Pool · Semaphore · Mutex · Atomics · time::sleep",
  ],
};
