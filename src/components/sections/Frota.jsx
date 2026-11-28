import { Truck, Anchor, Route, PackageCheck } from 'lucide-react';
import styles from './Frota.module.css';

/* ---------------------------------------------------------------------
   FROTA & OPERAÇÃO — THV.
   Sem fotos oficiais ainda: usamos uma cena industrial em SVG (carreta
   com bobinas de aço) como prova visual, no lugar de foto genérica.
   Atributos factuais da operação — nenhum número de frota inventado.
   O bloco visual está pronto para receber fotografia real depois.
   --------------------------------------------------------------------- */

const ATRIBUTOS = [
  {
    icon: Truck,
    title: 'Frota própria',
    text: 'Veículos dedicados ao transporte de cargas siderúrgicas.',
  },
  {
    icon: Anchor,
    title: 'Estiva e amarração',
    text: 'Carregamento planejado e amarração adequada a cada produto.',
  },
  {
    icon: Route,
    title: 'Acompanhamento da carga',
    text: 'Acompanhamento do carregamento à entrega.',
  },
  {
    icon: PackageCheck,
    title: 'Completas e fracionadas',
    text: 'Cargas completas e fracionadas controladas, conforme a operação.',
  },
];

export function Frota() {
  return (
    <section id="frota" className={styles.section}>
      <div className={`container ${styles.inner}`}>
        {/* ---------- Cena industrial (SVG) ---------- */}
        <div className={styles.spec} data-reveal><span>THV TRANSPORTES</span><strong>1987</strong><p>Transporte rodoviário de cargas siderúrgicas</p><ul><li>Aços longos e planos</li><li>Tubos de aço e concreto</li><li>Insumos industriais</li></ul></div>

        {/* ---------- Conteúdo ---------- */}
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <i className={styles.tick} aria-hidden="true" />
            Operação
          </span>
          <h2 className={styles.title}>Frota própria</h2>
          <p className={styles.lead}>
            Veículos dedicados ao transporte de produtos siderúrgicos.
          </p>

          <ul className={styles.attrs}>
            {ATRIBUTOS.map((a) => {
              const Icon = a.icon;
              return (
                <li key={a.title} className={styles.attr}>
                  <span className={styles.attrIcon}>
                    <Icon size={18} strokeWidth={2} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className={styles.attrTitle}>{a.title}</h3>
                    <p className={styles.attrText}>{a.text}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default Frota;
