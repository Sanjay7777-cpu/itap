import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { SectionHeading } from "./SectionHeading";

const faqs = [
  {
    q: "What is an NFC business card and how does iTap work?",
    a: "iTap is a premium NFC-enabled smart business card. When tapped against a modern smartphone, it instantly opens your customizable digital profile — no app or download required on either side.",
  },
  {
    q: "Which phones are compatible with iTap?",
    a: "Every iPhone from iPhone 7 onward (iOS 14+) and virtually all modern Android devices (Android 9+) with NFC enabled. For older devices, every iTap includes a QR code as an automatic backup.",
  },
  {
    q: "Do I need to install an app to use iTap?",
    a: "No. Neither you nor the person receiving your details needs to install anything. iTap uses standard NFC and web technology — your profile opens directly in the browser.",
  },
  {
    q: "Can I update my details after ordering?",
    a: "Yes — unlimited times. Log in to your dashboard, change your info, add new links, or refresh your branding. The card itself never needs to be reprinted.",
  },
  {
    q: "Can I customize the design of my iTap card?",
    a: "Absolutely. Choose from our premium finishes — matte black metal, brushed steel, PVC, or full-color custom print. Corporate accounts also get bespoke design and packaging.",
  },
  {
    q: "How durable is an iTap card?",
    a: "Our metal cards are aerospace-grade with laser-etched detail and are built to last years of daily use. PVC cards match the durability of a bank card.",
  },
  {
    q: "Is my data secure?",
    a: "Yes. All profile data is served over HTTPS with enterprise-grade encryption. You control what's shared, and you can revoke or update access anytime.",
  },
  {
    q: "Do you ship internationally?",
    a: "Yes. iTap ships worldwide from our Dubai facility, with expedited options for corporate rollouts across the GCC, Europe, and Asia.",
  },
  {
    q: "Do you offer corporate volume pricing?",
    a: "Yes — with dedicated account management, custom branding, SSO, and centralized analytics. Reach out via the contact form for a corporate quote.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="py-24 sm:py-32">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title={<>Everything you need <span className="text-gradient">to know</span>.</>}
          subtitle="Can't find what you're looking for? Reach out via the contact form below."
        />

        <div className="mt-12 rounded-3xl border border-border bg-card shadow-soft overflow-hidden">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-b border-border last:border-0 px-6">
                <AccordionTrigger className="text-left text-base font-medium text-foreground hover:text-primary py-5">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-5">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
