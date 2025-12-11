function Input(props) {
  return (
    <input
      className="border border-slate-300 py-2 px-4 outline-slate-400 rounded-md"
      type={props.type}
      placeholder={props.placeholder}
      value={props.value}
      onChange={props.onChange}
      //{...props} // to pass any other props dynamically
    />
  );
}
export default Input;
