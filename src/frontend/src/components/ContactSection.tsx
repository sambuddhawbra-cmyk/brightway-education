import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CheckCircle,
  ChevronRight,
  Clock,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { motion } from "motion/react";
import { useRef, useState } from "react";

const CONTACT_INFO = [
  {
    icon: MapPin,
    label: "Address",
    value: "14, Nehru Street, T. Nagar, Chennai – 600 017, Tamil Nadu",
  },
  { icon: Phone, label: "Phone", value: "+91 98765 43210" },
  { icon: Mail, label: "Email", value: "admissions@brightwayedu.com" },
  { icon: Clock, label: "Hours", value: "Mon – Sat: 9:00 AM – 6:00 PM" },
];

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const errs: Record<string, string> = {};
    const name = data.get("name") as string;
    const email = data.get("email") as string;
    const message = data.get("message") as string;
    if (!name || name.trim().length < 2)
      errs.name = "Please enter your full name.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      errs.email = "Please enter a valid email address.";
    if (!message || message.trim().length < 10)
      errs.message = "Message must be at least 10 characters.";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = formRef.current;
    if (!form) return;
    const data = new FormData(form);
    const errs = validate(data);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setSubmitted(true);
    form.reset();
  };

  return (
    <section
      id="contact"
      className="py-24 bg-background"
      data-ocid="contact.section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center mb-14"
        >
          <Badge className="bg-primary/10 text-primary border-0 mb-4">
            Get In Touch
          </Badge>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-4">
            Start Your <span className="gradient-text">Journey Today</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Speak with our admissions team to find the right course for you. We
            respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col gap-6"
          >
            {CONTACT_INFO.map(({ icon: Icon, label, value }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="flex gap-4 items-start"
                data-ocid={`contact.info.${i + 1}`}
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide mb-0.5">
                    {label}
                  </div>
                  <div className="text-foreground font-body">{value}</div>
                </div>
              </motion.div>
            ))}

            {/* Map placeholder */}
            <div className="mt-2 rounded-xl overflow-hidden border border-border shadow-card h-48 bg-muted/50 flex items-center justify-center">
              <div className="text-center text-muted-foreground">
                <MapPin className="w-8 h-8 mx-auto mb-2 text-primary/40" />
                <span className="text-sm">T. Nagar, Chennai</span>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="shadow-elevated border-border">
              <CardContent className="p-8">
                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col items-center gap-4 py-10 text-center"
                    data-ocid="contact.success_state"
                  >
                    <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                      <CheckCircle className="w-7 h-7 text-primary" />
                    </div>
                    <h3 className="font-display font-bold text-xl text-foreground">
                      Message Sent!
                    </h3>
                    <p className="text-muted-foreground text-sm max-w-xs">
                      Thank you for reaching out. Our admissions team will
                      contact you within 24 hours.
                    </p>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setSubmitted(false)}
                      data-ocid="contact.send_another_button"
                    >
                      Send Another Message
                    </Button>
                  </motion.div>
                ) : (
                  <form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    className="flex flex-col gap-5"
                    data-ocid="contact.form"
                    noValidate
                  >
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="name" className="text-sm font-medium">
                          Full Name
                        </Label>
                        <Input
                          id="name"
                          name="name"
                          placeholder="Ramesh Kumar"
                          className="border-input"
                          data-ocid="contact.name_input"
                          onBlur={(e) => {
                            if (!e.target.value.trim())
                              setErrors((prev) => ({
                                ...prev,
                                name: "Please enter your full name.",
                              }));
                            else
                              setErrors((prev) =>
                                Object.fromEntries(
                                  Object.entries(prev).filter(
                                    ([k]) => k !== "name",
                                  ),
                                ),
                              );
                          }}
                        />
                        {errors.name && (
                          <span
                            className="text-xs text-destructive"
                            data-ocid="contact.name.field_error"
                          >
                            {errors.name}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <Label htmlFor="email" className="text-sm font-medium">
                          Email
                        </Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          placeholder="ramesh@email.com"
                          className="border-input"
                          data-ocid="contact.email_input"
                          onBlur={(e) => {
                            if (
                              !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.target.value)
                            )
                              setErrors((prev) => ({
                                ...prev,
                                email: "Please enter a valid email.",
                              }));
                            else
                              setErrors((prev) =>
                                Object.fromEntries(
                                  Object.entries(prev).filter(
                                    ([k]) => k !== "email",
                                  ),
                                ),
                              );
                          }}
                        />
                        {errors.email && (
                          <span
                            className="text-xs text-destructive"
                            data-ocid="contact.email.field_error"
                          >
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="phone" className="text-sm font-medium">
                        Phone Number
                      </Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        className="border-input"
                        data-ocid="contact.phone_input"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="message" className="text-sm font-medium">
                        Message
                      </Label>
                      <Textarea
                        id="message"
                        name="message"
                        placeholder="I'm interested in the Full-Stack Web Development course…"
                        rows={4}
                        className="border-input resize-none"
                        data-ocid="contact.message_textarea"
                        onBlur={(e) => {
                          if (e.target.value.trim().length < 10)
                            setErrors((prev) => ({
                              ...prev,
                              message:
                                "Message must be at least 10 characters.",
                            }));
                          else
                            setErrors((prev) =>
                              Object.fromEntries(
                                Object.entries(prev).filter(
                                  ([k]) => k !== "message",
                                ),
                              ),
                            );
                        }}
                      />
                      {errors.message && (
                        <span
                          className="text-xs text-destructive"
                          data-ocid="contact.message.field_error"
                        >
                          {errors.message}
                        </span>
                      )}
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-display font-semibold shadow-card transition-smooth"
                      data-ocid="contact.submit_button"
                    >
                      Send Message
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
