function ToastMessage({ message }) {
  if (!message) return null;

  return (
    <div className="toast">
      {message}
    </div>
  );
}

export default ToastMessage;