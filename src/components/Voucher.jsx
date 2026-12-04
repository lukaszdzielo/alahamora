import envelope from '@/assets/svg/revelio/koperta.svg';

// Baner „Podaruj komuś trochę magii” (karta podarunkowa) – nad stopką, w obu miastach.
// Lokal jest fikcyjny, więc przycisk jest nieaktywny („Wkrótce”).
export default function Voucher() {
  return (
    <section className="voucher" aria-labelledby="voucher-title">
      <div className="wrap">
        <div className="voucher__card" data-appear="">
          {/* koperta z pieczęcią (rysunek Łukasza) – maska CSS, kolor z motywu miasta */}
          <span className="voucher__icon" style={{ '--icon': `url(${envelope.src})` }} aria-hidden="true" data-lazy="" />
          <div>
            <span className="voucher__kicker">Karta podarunkowa</span>
            <h2 id="voucher-title">Podaruj komuś trochę magii</h2>
            <p>
              <em>List z zaproszeniem do Dormitorium, w lakowanej kopercie.</em> Na kawę, deser albo całe urodziny –
              do odebrania na miejscu lub mailem.
            </p>
          </div>
          <a className="btn btn--solid" aria-disabled="true" title="Wkrótce">
            Zamów voucher
          </a>
        </div>
      </div>
    </section>
  );
}
