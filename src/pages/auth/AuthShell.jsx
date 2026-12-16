export default function AuthShell({ title, text, image, children }) {
  return (
    <div className="auth">
      <div className="card auth-card">
        <h1>{title}</h1>
        <p className="muted">{text}</p>
        {children}
      </div>
      {image && <img className="auth-art" src={image} alt="" />}
    </div>
  )
}
