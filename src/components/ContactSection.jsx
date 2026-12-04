import {
  Linkedin,
  Github,
  Mail,
  MapPin,
  Send,
  ArrowUpRight,
} from "lucide-react";

import { useToast } from "@/hooks/use-toast";
import { useState } from "react";
import emailjs from "@emailjs/browser";

export const ContactSection = ({ isContactPage = false }) => {  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    const form = e.currentTarget;

    setIsSubmitting(true);

    try {
      await emailjs.sendForm(
        "service_8dxb1py",
        "template_8r9eprg",
        form,
        "wFOo4E9hYTabeS1Wx"
      );

      toast({
        title: "Message sent!",
        description:
          "Thank you for reaching out. I'll get back to you soon.",
      });

      form.reset();
    } catch (error) {
      console.error(error);

      toast({
        title: "Unable to send message",
        description:
          "Please try again or contact me directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputStyles =
    "w-full px-4 py-3 rounded-lg border border-[#294538]/15 bg-white text-[#294538] placeholder:text-[#929b92] focus:outline-none focus:ring-2 focus:ring-[#294538]/40 transition-colors";

  return (
    <section
    id="contact"
    className={`bg-[#294538] text-white ${
      isContactPage
        ? "py-12 md:py-16"
        : "py-24 md:py-32"
    }`}
  >
      <div className="container max-w-6xl mx-auto px-6">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Contact introduction */}
        
{/* Contact introduction */}
<div className="space-y-7">

  {!isContactPage && (
    <p className="text-sm uppercase tracking-[0.2em] text-[#c5d3bd]">
      Let's connect
    </p>
  )}

  <h2 className="text-3xl md:text-5xl font-semibold leading-tight text-white">
    {isContactPage
      ? "Let's start something."
      : "Good things begin with a conversation."}
  </h2>

  <p className="text-[#e2e9e0] text-lg leading-relaxed">
    {isContactPage
      ? "You can reach me directly through the channels below or send me a message using the contact form."
      : "I'm always interested in connecting with people across e-commerce, technology and agriculture."}
  </p>

  {!isContactPage && (
    <p className="text-[#e2e9e0] leading-relaxed">
      Whether it's a professional opportunity,
      collaboration or simply a shared interest,
      I'd love to hear from you.
    </p>
  )}

  
            {/* Contact information */}
            <div className="space-y-5 pt-5">

              <a
                href="mailto:sarshabryant@gmail.com"
                className="flex items-center gap-4 text-[#e2e9e0] hover:text-white transition-colors break-all"
              >
                <Mail size={21} className="shrink-0" />
                sarshabryant@gmail.com
              </a>

              <div className="flex items-center gap-4 text-[#e2e9e0]">
                <MapPin size={21} />
                Brisbane, Australia
              </div>

            </div>

            {/* Social links */}
            <div className="flex flex-wrap gap-4 pt-4">

              <a
                href="https://www.linkedin.com/in/sarsha-paris-ba2a15222/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
              >
                <Linkedin size={18} />
                LinkedIn
                <ArrowUpRight size={15} />
              </a>

              <a
                href="https://github.com/theblondedev"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/30 hover:bg-white/10 transition-colors"
              >
                <Github size={18} />
                GitHub
                <ArrowUpRight size={15} />
              </a>

            </div>
          </div>

          {/* Contact form */}
          <div className="bg-[#f7f5ef] text-[#294538] rounded-2xl p-7 md:p-10">

            <h3 className="text-2xl font-semibold mb-2">
              Send a message
            </h3>

            <p className="text-[#59665e] mb-8">
              I'd love to hear what's on your mind.
            </p>

            <form
              name="contact"
              onSubmit={handleSubmit}
              className="space-y-6"
            >

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                >
                  Your name
                </label>

                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="Full name"
                  className={inputStyles}
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                >
                  Email address
                </label>

                <input
                  type="email"
                  id="email"
                  name="email"
                  autoComplete="email"
                  required
                  placeholder="Your email address"
                  className={inputStyles}
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                >
                  Your message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  placeholder="Tell me a little about yourself or what you'd like to discuss..."
                  className={`${inputStyles} resize-y`}
                />
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-3 bg-[#294538] text-white px-6 py-3.5 rounded-full hover:bg-[#3d5949] transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send message"}
                <Send size={17} />
              </button>

            </form>
          </div>

        </div>
      </div>
    </section>
  );
};