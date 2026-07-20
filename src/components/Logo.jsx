/** Marca da HG. A imagem fica em public/logo.webp. */
function Logo() {
  return (
    <a href="#topo" className="brand" aria-label="HG Estética Automotiva">
      <img
        className="logo-mark"
        src="/logo.webp"
        alt=""
        width="46"
        height="46"
        aria-hidden="true"
      />
      <span className="brand-text">
        <span className="brand-name">
          HG Estética<span className="dot">.</span>
        </span>
        <span className="brand-sub">Automotiva</span>
      </span>
    </a>
  )
}

export default Logo
