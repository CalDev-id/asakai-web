import {T} from "../language";
import Inquiry from "./inquiry";

import {createPageMetadata} from "../seo";

export const metadata=createPageMetadata("en",{
 path:"/contact/",
 title:"Contact Asakai | Partnerships & Collaboration",
 description:"Contact Asakai about media partnerships, brand collaborations, creative projects, and digital technology inquiries.",
 keywords:["contact Asakai","anime media partnerships","brand collaborations","creative partnerships"]
});

export default function Contact(){
 return <main className="contact-page">
  <section className="contact-hero contact-hero-simple">
   <div className="wrap contact-hero-layout-simple">
    <div className="contact-hero-copy-simple">
     <div className="eyebrow"><T>GET IN TOUCH</T></div>
     <h1><T>Let's Start a</T> <em><T>Conversation</T></em></h1>
     <p><T>Have a project, partnership idea, or question? Tell us what you are building.</T></p>
    </div>
   </div>
  </section>
  <section className="wrap contact-main-simple">
   <div className="contact-layout-simple">
    <div className="contact-form-shell-simple">
     <h2 className="contact-form-title"><T>Send us a Message</T></h2>
     <Inquiry/>
    </div>
    <aside className="contact-aside-simple">
     <p className="contact-info-intro"><T>We're always open to new ideas, partnerships, and conversations. Don't hesitate!</T></p>
     <div className="contact-info-divider"/>
     <div className="contact-info-item">
      <span className="contact-info-label"><T>Contact channels</T></span>
      <p><T>Official contact details will be published when available.</T></p>
     </div>
    </aside>
   </div>
   <div className="contact-guidance-simple">
    <h2><T>Make your inquiry clear</T></h2>
    <p><T id="Asakai menerima pertanyaan mengenai kemitraan dan sponsorship, kolaborasi brand dan kreatif, kebutuhan media dan editorial, serta proyek teknologi atau produk digital. Pilih kategori yang paling sesuai pada formulir dan jelaskan pihak atau proyek yang terlibat agar konteks permintaan mudah dipahami.">Asakai welcomes inquiries about partnerships and sponsorships, brand and creative collaborations, media and editorial requests, and technology or digital product projects. Choose the closest category in the form and describe the organization or project involved so the context is clear.</T></p>
    <p><T id="Untuk memulai percakapan, sertakan tujuan pertanyaan, tautan yang relevan, bentuk kerja sama yang diharapkan, dan tanggal penting jika ada. Formulir ini menyiapkan pesan untuk disalin ke perangkat Anda; pesan tidak dikirim secara otomatis.">To make a useful first message, include the purpose of your inquiry, relevant links, the type of collaboration you have in mind, and any important dates. The form prepares a message for you to copy; it does not submit it automatically.</T></p>
   </div>
  </section>
 </main>
}
