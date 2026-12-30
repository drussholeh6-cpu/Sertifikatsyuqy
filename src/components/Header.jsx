import { CONFIG } from '../config.js';

const aset = (f) => `${import.meta.env.BASE_URL}${f}`;

export default function Header() {
  return (
    <header>
      <img className="hias kiri" src={aset('hias-kiri.png')} alt="" />
      <img className="hias kanan" src={aset('hias-kanan.png')} alt="" />
      <div className="logos">
        <img src={aset('logo-htq.png')} alt="Logo HTQ" />
        <img src={aset('logo-syauqy.png')} alt="Logo SYAUQY" />
        <div className="t">
          HAI’AH TAHFIZH AL-QUR’AN<span>UIN MAULANA MALIK IBRAHIM MALANG</span>
        </div>
      </div>
      <h1>
        <img src={aset('judul-syauqy.png')} alt={CONFIG.eventName} />
      </h1>
      <div className="resmi">E-Certificate Resmi {CONFIG.eventTitle}</div>
      <p className="tema">{CONFIG.tema}</p>
      <div className="periode">{CONFIG.periode}</div>
    </header>
  );
}
