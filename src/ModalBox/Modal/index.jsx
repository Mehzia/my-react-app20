const Modal = ({isOpen,onClose,children}) => {
    if (!isOpen) return null;
    return (
        <div style={overlay}>
      <div style={modal}>
            <button onClick={onClose}>Close</button>
            {children}
        </div>
        </div>
    )
    

}
export default Modal;

const overlay = {
  position: "fixed",
  width: "100%",
  height: "100%",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  background: "rgba(0,0,0,0.5)",
};

const modal = {
  background: "#fff",
  padding: "20px",
};
