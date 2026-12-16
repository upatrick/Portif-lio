import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { IconMail as Mail, IconMapPin as MapPin, IconPhone as Phone, IconUser as User, IconCircleCheck as CheckCircle, IconSparkles as Sparkles, IconMessage as MessageSquare, IconClock as Clock, IconBrandGithub as Github, IconBrandLinkedin as Linkedin, IconHeart as Heart, IconTextCaption as Subject } from "@tabler/icons-react";
import { SendButton } from "./motion/send-button";
import { cn } from "../lib/utils";

// Contact adaptation of https://beui.dev/components/blocks/signup-form
const fields = [
  { name: "name", icon: User },
  { name: "email", icon: Mail },
  { name: "subject", icon: Subject },
  { name: "message", icon: MessageSquare },
] as const;

const socialLinks = [
  {
    name: "GitHub",
    icon: Github,
    href: "https://github.com/upatrick",
    color: "hover:text-gray-900 dark:hover:text-gray-100",
    gradient: "from-gray-600 to-gray-800",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/in/patrick-dutra-791b43237/",
    color: "hover:text-blue-600",
    gradient: "from-blue-600 to-blue-800",
  },
];

const contactSchema = z.object({
  name: z.string().trim().min(2, "contact.form.errors.nameMin"),
  email: z.string().trim().email("contact.form.errors.emailInvalid"),
  subject: z.string().trim().min(5, "contact.form.errors.subjectMin"),
  message: z.string().trim().min(10, "contact.form.errors.messageMin"),
});

type ContactFormData = z.infer<typeof contactSchema>;

export default function Contact() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [sent, setSent] = useState(false);

  const contactInfo = [
    {
      icon: Mail,
      label: t("contact.info.email.label"),
      value: t("contact.info.email.value"),
      href: "mailto:patrickdutra100@hotmail.com",
      gradient: "from-blue-500 to-cyan-500",
      description: t("contact.info.email.description"),
    },
    {
      icon: Phone,
      label: t("contact.info.phone.label"),
      value: t("contact.info.phone.value"),
      href: "tel:+5511999999999",
      gradient: "from-green-500 to-emerald-500",
      description: t("contact.info.phone.description"),
    },
    {
      icon: MapPin,
      label: t("contact.info.location.label"),
      value: t("contact.info.location.value"),
      href: "#",
      gradient: "from-purple-500 to-pink-500",
      description: t("contact.info.location.description"),
    },
  ];

  const quickStats = [
    { icon: MessageSquare, label: t("contact.quickStats.response"), value: "< 24h" },
    { icon: Clock, label: t("contact.quickStats.availability"), value: t("contact.quickStats.fullTime") },
    { icon: Heart, label: t("contact.quickStats.projects"), value: "10+" },
  ];
  const {
    register,
    watch,
    setError,
    handleSubmit,
    formState: { errors, touchedFields, isSubmitting },
    reset,
  } = useForm<ContactFormData>({
    mode: "onTouched",
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    try {
      // EmailJS configuration - You'll need to set these up in your EmailJS account
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "portifolio";
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_9kqqsrr";
      const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "dPEKVzDCRLHr-q38D";

      const templateParams = {
        from_name: data.name,
        from_email: data.email,
        reply_to: data.email,
        subject: data.subject,
        message: data.message,
        to_name: "Patrick Dutra",
      };

      const { default: emailjs } = await import("@emailjs/browser");
      await emailjs.send(serviceId, templateId, templateParams, publicKey);

      // Reset form after successful submission
      reset();
      setSent(true);
    } catch (error) {
      console.error("EmailJS error:", error);
      setError("root", { type: "server" });
    }
  };

  return (
    <section
      id="contact"
      className="section-surface relative overflow-hidden py-20"
    >
      <div className="container max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-primary/10 to-purple-500/10 text-primary text-sm font-medium border border-primary/20 mb-4"
          >
            <Sparkles className="w-4 h-4 mr-2 animate-pulse" />
            {t("contact.badge")}
          </motion.div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            {t("contact.title")}
          </h2>
        </motion.div>

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-16"
        >
          {quickStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              className="text-center p-6 bg-background/50 backdrop-blur-sm rounded-2xl border border-border/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r from-primary/10 to-purple-500/10 mb-3">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8 order-2 lg:order-1"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-6 text-foreground">
                {t("contact.info.title")}
              </h3>
              <p className="text-muted-foreground mb-8 leading-relaxed">
                {t("contact.info.description")}
              </p>
            </div>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.a
                  key={info.label}
                  href={info.href}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, y: -2 }}
                  className="group block p-6 bg-background/50 backdrop-blur-sm rounded-2xl border border-border/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300"
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`p-3 bg-gradient-to-r ${info.gradient} rounded-xl group-hover:scale-110 transition-transform duration-300`}
                    >
                      <info.icon className="h-6 w-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-lg group-hover:text-primary transition-colors">
                        {info.label}
                      </p>
                      <p className="text-muted-foreground mb-1">{info.value}</p>
                      <p className="text-sm text-primary/70">{info.description}</p>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold mb-6 text-lg text-foreground">
                {t("contact.social.title")}
              </h4>
              <div className="flex flex-wrap gap-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`group flex items-center gap-3 px-6 py-3 bg-background/50 backdrop-blur-sm rounded-2xl border border-border/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300 ${social.color}`}
                  >
                    <div
                      className={`p-2 bg-gradient-to-r ${social.gradient} rounded-lg group-hover:scale-110 transition-transform duration-300`}
                    >
                      <social.icon className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-medium">{social.name}</span>
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="order-1 lg:order-2"
          >
            <form
              noValidate
              aria-labelledby="contact-form-title"
              onSubmit={handleSubmit(onSubmit)}
              onChange={() => setSent(false)}
              className="mx-auto flex w-full max-w-md flex-col gap-5 rounded-3xl border border-border p-5 sm:p-6"
            >
              <div className="flex flex-col gap-1">
                <h3 id="contact-form-title" className="text-xl font-medium tracking-tight">
                  {t("contact.form.title")}
                </h3>
                <p className="text-sm text-muted-foreground">{t("contact.form.description")}</p>
              </div>

              <div className="flex flex-col gap-1">
                {fields.map(({ name, icon: Icon }) => {
                  const error = errors[name]?.message;
                  const valid = touchedFields[name] && !error && contactSchema.shape[name].safeParse(watch(name)).success;
                  const multiline = name === "message";
                  const props = {
                    ...register(name),
                    id: name,
                    required: true,
                    readOnly: isSubmitting,
                    "aria-invalid": !!error,
                    "aria-describedby": error ? name + "-error" : undefined,
                    placeholder: t("contact.form.placeholders." + name),
                    className: "block w-full bg-transparent pl-10 pr-9 text-base leading-6 text-foreground outline-none placeholder:text-muted-foreground/60",
                  };

                  return (
                    <div key={name} className="flex flex-col gap-1.5">
                      <label htmlFor={name} className="px-1 text-sm font-medium">
                        {t("contact.form." + name)} *
                      </label>
                      <motion.div
                        initial={false}
                        animate={{ x: error && !reduceMotion ? [0, -4, 4, -3, 3, 0] : 0 }}
                        transition={{ duration: 0.28 }}
                        className={cn(
                          "group relative border transition-colors duration-200 focus-within:ring-2",
                          multiline ? "rounded-3xl" : "rounded-full",
                          error
                            ? "border-destructive ring-2 ring-destructive/25"
                            : "border-input hover:border-primary/50 focus-within:border-primary focus-within:ring-ring/30",
                        )}
                      >
                        <Icon aria-hidden className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted-foreground transition-colors group-focus-within:text-primary" />
                        {multiline ? (
                          <textarea {...props} rows={4} className={cn(props.className, "min-h-28 resize-y rounded-3xl py-2.5")} />
                        ) : (
                          <input
                            {...props}
                            type={name === "email" ? "email" : "text"}
                            autoComplete={name === "subject" ? "off" : name}
                            className={cn(props.className, "h-11 rounded-full")}
                          />
                        )}
                        {valid && (
                          <motion.span
                            aria-hidden
                            initial={reduceMotion ? false : { scale: 0 }}
                            animate={{ scale: 1 }}
                            className="pointer-events-none absolute right-3 top-3 text-emerald-600 dark:text-emerald-400"
                          >
                            <CheckCircle className="h-5 w-5" />
                          </motion.span>
                        )}
                      </motion.div>
                      <div className="min-h-4">
                        {error && (
                          <motion.p
                            id={name + "-error"}
                            role="alert"
                            initial={reduceMotion ? false : { opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="px-1 text-xs text-destructive"
                          >
                            {t(error)}
                          </motion.p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {errors.root && (
                <p role="alert" className="rounded-2xl border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {t("contact.form.sendFailed")}
                </p>
              )}
              <SendButton
                type="submit"
                disabled={isSubmitting}
                status={isSubmitting ? "sending" : sent ? "sent" : "idle"}
                className="h-12 w-full justify-center"
                labels={{
                  send: t("contact.form.button.send"),
                  sending: t("contact.form.button.sending"),
                  sent: t("contact.form.button.sent"),
                }}
              />
              {sent && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center text-sm text-emerald-700 dark:text-emerald-400"
                >
                  {t("contact.form.success")}
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
