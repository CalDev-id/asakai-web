import {T} from "../language";
import Inquiry from "./inquiry";

export const metadata={
 title:"Contact",
 description:"Get in touch with Asakai for partnerships, creative collaborations, media inquiries, and digital projects."
};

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
  </section>
 </main>
}
