"use client";
import { useEffect, useRef } from "react";
import { db } from "@/lib/data";
export default function PropertyViewTracker({propertyId}:{propertyId:string}){
  const tracked=useRef(false);
  useEffect(()=>{
    if(tracked.current||!db||!propertyId)return;
    tracked.current=true;
    void db.from("property_views").insert({property_id:propertyId});
  },[propertyId]);
  return null;
}
