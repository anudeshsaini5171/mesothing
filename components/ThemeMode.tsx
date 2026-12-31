"use client";
import {useEffect,useState} from "react";
type Choice="system"|"light"|"dark";
export default function ThemeMode(){
 const [choice,setChoice]=useState<Choice>("system");
 useEffect(()=>{
  const saved=localStorage.getItem("mesothing-theme") as Choice|null;
  const initial=saved==="light"||saved==="dark"||saved==="system"?saved:"system";
  setChoice(initial);
  const media=window.matchMedia("(prefers-color-scheme: dark)");
  const apply=(v:Choice)=>{document.documentElement.dataset.theme=v==="system"?(media.matches?"dark":"light"):v};
  apply(initial);
  const onSystem=()=>{if((localStorage.getItem("mesothing-theme")||"system")==="system")apply("system")};
  media.addEventListener?.("change",onSystem);
  return()=>media.removeEventListener?.("change",onSystem);
 },[]);
 function change(v:Choice){
  setChoice(v);localStorage.setItem("mesothing-theme",v);
  document.documentElement.dataset.theme=v==="system"?(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):v;
 }
 return <div className="theme-mode" role="group" aria-label="Theme mode">{(["system","light","dark"] as Choice[]).map(v=><button key={v} type="button" aria-pressed={choice===v} onClick={()=>change(v)}>{v==="system"?"◐":v==="light"?"☀":"☾"} {v[0].toUpperCase()+v.slice(1)}</button>)}</div>;
}