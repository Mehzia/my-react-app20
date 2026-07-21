import Modal from "./Modal/index.jsx";
import { useState } from "react";
const ModalBox = () => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div>
            <h1>Modal Box</h1>
            <button onClick={() => setIsOpen(true)}>Open Modal</button>
            <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
                <p>This is the modal content.</p>
            </Modal>
        </div>
    )
}
export default ModalBox;