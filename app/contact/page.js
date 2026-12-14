import Link from "next/link";
import {T} from "../language";
import Inquiry from "./inquiry";

export const metadata={
 title:"Contact",
 description:"Get in touch with Asakai for partnerships, creative collaborations, media inquiries, and digital projects."
};

const topics=[
 ["01","Partnerships & sponsorships"],
 ["02","Brand & creative collaborations"],
 ["03","Media & editorial inquiries"],
 ["04","Technology & digital products"]
];

export default function Contact(){
 return <main className="contact-page">
  <section className="contact-hero">
   <div className="wrap contact-hero-layout">
    <div className="contact-hero-copy">
     <div className="eyebrow"><T>CONTACT ASAKAI</T></div>
     <h1><T>Good things start with a</T> <em><T>conversation.</T></em></h1>
     <p><T>Have a project, partnership idea, or question? Tell us what you are building.</T></p>
     <div className="contact-hero-tags"><span><T>Partnerships</T></span><span><T>Creative collaboration</T></span><span><T>Media inquiries</T></span></div>
    </div>
    <div className="contact-hero-art" aria-hidden="true">
     <div className="contact-art-orbit orbit-a"/><div className="contact-art-orbit orbit-b"/><div className="contact-art-orbit orbit-c"/>
     <div className="contact-art-core"><span>asakai<span className="contact-art-dot">.</span></span><small>LET'S CONNECT</small></div>
     <i className="contact-art-spark spark-a"/><i className="contact-art-spark spark-b"/><i className="contact-art-spark spark-c"/>
    </div>
   </div>
  </section>
  <section className="wrap contact-main">
   <div className="contact-section-heading"><div className="eyebrow"><T>START A CONVERSATION</T></div><h2><T>Tell us what you are</T> <em><T>thinking.</T></em></h2><p><T>A few details will help us understand your idea and where it could lead.</T></p></div>
   <div className="contact-layout">
    <div className="contact-form-shell"><Inquiry/></div>
    <aside className="contact-aside">
     <div className="contact-aside-top"><span className="contact-aside-kicker">ASAKAI / 2026</span><h3><T>Let's make something meaningful.</T></h3><p><T>We bring communities, creativity, and technology together. Here are a few ways to connect with us.</T></p></div>
     <div className="contact-topic-heading"><T>WHAT WE CAN TALK ABOUT</T></div>
     <div className="contact-topic-list">{topics.map(([number,label])=><div className="contact-topic" key={number}><span>{number}</span><strong><T>{label}</T></strong><i>↗</i></div>)}</div>
     <Link className="contact-aside-link" href="/brands/"><T>Explore the Asakai ecosystem</T><span>↗</span></Link>
    </aside>
   </div>
   <p className="contact-privacy-note"><span aria-hidden="true">✳</span><T>Your inquiry is only copied to your device. Nothing is sent until you choose to share it.</T></p>
  </section>
 </main>
}
