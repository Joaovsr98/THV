import {useEffect,useRef} from 'react';
import {FileText,ArrowDown} from 'lucide-react';
import Button from '../ui/Button.jsx';
import {steelFrame} from '../../motion/steel.mjs';
import styles from './Hero.module.css';
const photo="https://thumb.wikimedia.org/wikipedia/commons/thumb/2/27/Steel_coils_loaded_on_truck_deck.jpg/960px-Steel_coils_loaded_on_truck_deck.jpg";
export default function Hero(){
 const root=useRef(null),stage=useRef(null),image=useRef(null),bar=useRef(null);
 useEffect(()=>{
  const section=root.current,scene=stage.current,img=image.current,progress=bar.current,mq=matchMedia('(prefers-reduced-motion: reduce)');let raf=0,visible=true,dead=false;
  function paint(){raf=0;if(dead||!visible||document.hidden)return;const p=mq.matches?0:Math.max(0,Math.min(1,-section.getBoundingClientRect().top/Math.max(1,section.offsetHeight-scene.offsetHeight)));const f=steelFrame(p);img.style.transform='translate3d('+f.x+'%,0,0) scale('+f.scale+')';progress.style.width=(p*100)+'%'}
  function wake(){if(!raf&&!dead&&visible&&!document.hidden)raf=requestAnimationFrame(paint)}
  const io=new IntersectionObserver(([e])=>{visible=e.isIntersecting;if(visible)wake();else{cancelAnimationFrame(raf);raf=0}});io.observe(section);
  const ro=new ResizeObserver(wake);ro.observe(section);window.addEventListener('scroll',wake,{passive:true});window.addEventListener('resize',wake,{passive:true});mq.addEventListener('change',wake);document.addEventListener('visibilitychange',wake);wake();
  return()=>{dead=true;cancelAnimationFrame(raf);io.disconnect();ro.disconnect();window.removeEventListener('scroll',wake);window.removeEventListener('resize',wake);mq.removeEventListener('change',wake);document.removeEventListener('visibilitychange',wake)};
 },[]);
 return <>
 <section id="inicio" ref={root} className={styles.journey} aria-labelledby="thv-title">
  <div ref={stage} className={styles.stage}><img ref={image} className={styles.photo} src={photo} alt="" referrerPolicy="no-referrer" fetchPriority="high" decoding="async" onError={e=>{e.currentTarget.hidden=true}}/><div className={styles.shade}/><div className={styles.progress} aria-hidden="true"><i ref={bar}/></div><a className={styles.credit} href="https://commons.wikimedia.org/wiki/File:Steel_coils_loaded_on_truck_deck.jpg" target="_blank" rel="noopener noreferrer">Imagem ilustrativa · Fumikas Sagisavas / CC0</a></div>
  <div className={styles.chapters}>
   <article className={styles.chapter}><div className={styles.copy}><span className={styles.eyebrow}>THV Transportes · Desde 1987</span><h1 id="thv-title">Transporte de cargas siderúrgicas.</h1><p>Aços, tubos e insumos industriais. Cargas completas e fracionadas.</p><div className={styles.ctas}><Button href="#cotacao" variant="primary" size="lg" icon={FileText}>Solicitar cotação</Button></div><a className={styles.next} href="#thv-cargas">Conheça os serviços <ArrowDown size={17}/></a></div></article>
   <article className={styles.chapter} id="thv-cargas"><div className={styles.copy}><span className={styles.eyebrow}>Tipos de carga</span><h2>Aços e tubos.</h2><p>Transporte de produtos siderúrgicos e insumos para a indústria.</p><a className={styles.next} href="#servicos">Ver tipos de carga <ArrowDown size={17}/></a></div></article>
   <article className={styles.chapter}><div className={styles.copy}><span className={styles.eyebrow}>Operação rodoviária</span><h2>Frota própria.</h2><p>Monitoramento 24 horas, escolta e documentação eletrônica.</p><Button href="#cotacao" variant="primary" size="lg" icon={FileText}>Solicitar cotação</Button></div></article>
  </div>
 </section>
 <div className={styles.facts}><div><strong>1987</strong><span>Início das atividades</span></div><div><strong>5</strong><span>Estados com presença</span></div><div><strong>Siderúrgica</strong><span>Carga especializada</span></div></div>
 </>;
}
