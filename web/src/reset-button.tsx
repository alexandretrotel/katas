import {
  AlertDialog,
  AlertDialogBackdrop,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@ui-sdk/react/alert-dialog";
import { RotateCcw } from "lucide-react";

export function ResetButton({ onReset }: { onReset: () => void }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger className="button ghost">
        <RotateCcw aria-hidden="true" />
        <span className="label">Reset</span>
      </AlertDialogTrigger>
      <AlertDialogBackdrop />
      <AlertDialogContent>
        <AlertDialogTitle>Reset this kata?</AlertDialogTitle>
        <AlertDialogDescription>
          Your answer will be deleted, and the kata will be empty again.
        </AlertDialogDescription>
        <div className="answers">
          <AlertDialogClose className="button">Keep my answer</AlertDialogClose>
          <AlertDialogClose className="button danger" value="confirm" onClick={onReset}>
            Reset kata
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
