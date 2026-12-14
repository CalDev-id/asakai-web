"use client";
import {T,useLanguage} from "../language";
import {useState} from "react";

export default function Inquiry(){
 const {t}=useLanguage();
 const [status,setStatus]=useState("");
 async function copy(e){
  e.preventDefault();
  const f=new FormData(e.currentTarget);
  const message=[
   t("Name")+": "+f.get("name"),
   t("Email")+": "+f.get("email"),
   t("Subject")+": "+f.get("subject"),
   "",
   t("Message")+":",
   f.get("message")
  ].join("\n");
  try{await navigator.clipboard.writeText(message);setStatus("Inquiry copied. No message has been sent.")}
  catch{setStatus("Unable to copy automatically. Please copy your message manually.")}
 }
 return <form className="inquiry" onSubmit={copy}>
  <div className="form-row">
   <label><span><T>Full name</T> *</span><input name="name" required placeholder={t("Your name")} autoComplete="name"/></label>
   <label><span><T>Email address</T> *</span><input name="email" required type="email" placeholder="you@example.com" autoComplete="email"/></label>
  </div>
  <label><span><T>Subject</T> *</span><input name="subject" required placeholder={t("How can we help?")}/></label>
  <label><span><T>Message</T> *</span><textarea name="message" required rows="5" placeholder={t("Tell us about your idea or project…")}/></label>
  <div className="inquiry-submit-row"><button className="pill primary" type="submit"><T>Copy Inquiry</T><span aria-hidden="true">↗</span></button></div>
  <p className="form-note"><T>Online messaging is not enabled yet. This form only prepares and copies your inquiry to your device.</T></p>
  <p role="status" aria-live="polite" className="form-status">{status?<T>{status}</T>:null}</p>
 </form>
}
