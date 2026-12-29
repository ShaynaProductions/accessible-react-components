import { useRef, type JSX } from "react";
import { Button } from "@accessible-react-components/showcase";

export default function QuickModalExample(): JSX.Element {
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <div className="example-box">
      <Button type="button" onPress={() => dialogRef.current?.showModal()}>
        Open quick modal
      </Button>
      <dialog
        ref={dialogRef}
        className="quick-modal"
        aria-labelledby="quick-modal-title"
        aria-describedby="quick-modal-description"
      >
        <h2 id="quick-modal-title">Quick modal</h2>
        <p id="quick-modal-description">
          This dialog can be dismissed with Escape or the close button.
        </p>
        <Button type="button" onPress={() => dialogRef.current?.close()}>
          Close
        </Button>
      </dialog>
    </div>
  );
}