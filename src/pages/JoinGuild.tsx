import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm, Controller, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { z } from "zod";
import {
  UserPlus,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Camera,
  ShieldCheck,
} from "lucide-react";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  joinGuildSchema,
  GUILD_CITY_OPTIONS,
  GUILD_CATEGORY_OPTIONS,
} from "@/lib/contactFormSchemas";
import { sendInquiryEmail } from "@/services/emailService";
import { STUDIO_WHATSAPP_NUMBER } from "@/data/talentRoster";

// The reused email/message fields use `.or(z.literal('').transform(...))`, so
// zod input/output types diverge — bind the form to the *input* type.
type JoinGuildFormValues = z.input<typeof joinGuildSchema>;
const resolver = zodResolver(joinGuildSchema) as unknown as Resolver<JoinGuildFormValues>;

const CITY_LABELS: Record<(typeof GUILD_CITY_OPTIONS)[number], string> = {
  sialkot: "Sialkot",
  lahore: "Lahore",
  islamabad: "Islamabad",
  rawalpindi: "Rawalpindi",
  other: "Other city / district",
};

const CATEGORY_LABELS: Record<(typeof GUILD_CATEGORY_OPTIONS)[number], string> = {
  "ladies-only-wedding": "Ladies-Only Wedding",
  "cinematic-wedding-film": "Cinematic Wedding Film",
  "commercial-catalogue": "Commercial & Catalogue",
  "executive-headshots": "Executive Headshots",
  "drone-cinematography": "Drone Cinematography",
};

const TIER_OPTIONS = [
  {
    value: "guild-apprentice",
    label: "Tier 3 · Guild Apprentice",
    hint: "Training placement under the Sialkot Apprenticeship Program.",
  },
  {
    value: "certified-professional",
    label: "Tier 2 · Certified Professional",
    hint: "Full PCP audit — camera redundancy, colour workflow, delivery benchmarks.",
  },
] as const;

const yesNo = (v: boolean | undefined) => (v ? "YES" : "NO");
const orNone = (v: string | undefined) => (v && v.trim() ? v.trim() : "(not provided)");

/** Unified audit payload — identical document goes to email and WhatsApp. */
const formatGuildIntakeDocument = (values: JoinGuildFormValues): string => [
  "=== GUILD INTAKE APPLICATION — PCP STANDARD ===",
  "",
  "— IDENTITY & BASE —",
  `Name: ${values.name?.trim() || "(blank)"}`,
  `Phone: ${values.phone || "(blank)"}`,
  `Email: ${orNone(values.email)}`,
  `Based in: ${values.basedIn ? CITY_LABELS[values.basedIn] : "(unselected)"}`,
  `Languages: ${orNone(values.languagesSpoken)}`,
  `Portfolio: ${orNone(values.portfolioLinks)}`,
  "",
  "— ACCREDITATION —",
  `Tier applied: ${
    values.tierApplied
      ? TIER_OPTIONS.find((t) => t.value === values.tierApplied)?.label ?? values.tierApplied
      : "(unselected)"
  }`,
  `Disciplines: ${
    values.categories?.length
      ? values.categories.map((c) => CATEGORY_LABELS[c]).join(" / ")
      : "(none selected)"
  }`,
  "",
  "— TECHNICAL AUDIT —",
  `Primary body: ${orNone(values.primaryCameraBody)}`,
  `Backup body: ${orNone(values.backupCameraBody)}`,
  `Dual-card recording: ${yesNo(values.dualCardRecording)}`,
  `Lenses: ${orNone(values.lensesSummary)}`,
  `Lighting: ${orNone(values.lightingManifest)}`,
  `Drone operator: ${yesNo(values.droneOperator)}`,
  `CAA clearance: ${yesNo(values.caaClearance)}`,
  "",
  "— AFFILIATION & ETHICS —",
  `Association member: ${yesNo(values.associationMember)}`,
  `Women's Wing: ${yesNo(values.womensWing)}`,
  `Code of conduct: ${values.codeOfConduct ? "ACCEPTED" : "NOT ACCEPTED"}`,
  "",
  "— MESSAGE —",
  orNone(values.message),
  "",
  "[Source: /join-guild]",
].join("\n");

export default function JoinGuild() {
  const [submitState, setSubmitState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);

  const form = useForm<JoinGuildFormValues>({
    resolver,
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      basedIn: undefined,
      languagesSpoken: "",
      portfolioLinks: "",
      tierApplied: undefined,
      categories: [],
      primaryCameraBody: "",
      backupCameraBody: "",
      dualCardRecording: false,
      lensesSummary: "",
      lightingManifest: "",
      droneOperator: false,
      caaClearance: false,
      associationMember: false,
      womensWing: false,
      codeOfConduct: false,
      message: "",
    },
  });

  const values = watchAll(form);
  const whatsappHref = `https://wa.me/${STUDIO_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formatGuildIntakeDocument(values).slice(0, 1800),
  )}`;

  const onSubmit = async (data: JoinGuildFormValues) => {
    setSubmitState("sending");
    setSubmitError(null);
    try {
      const response = await sendInquiryEmail({
        name: data.name,
        email: data.email ?? "",
        phone: data.phone,
        eventType: "Guild Intake Application",
        message: formatGuildIntakeDocument(data),
        source: "join-guild",
      });
      if (response.success) {
        setSubmitState("sent");
      } else {
        setSubmitState("error");
        setSubmitError(
          response.error ?? "The application could not be sent. Please use the WhatsApp channel below.",
        );
      }
    } catch (error) {
      setSubmitState("error");
      setSubmitError(
        error instanceof Error ? error.message : "Unexpected error — please use the WhatsApp channel below.",
      );
    }
  };

  const err = (field: keyof JoinGuildFormValues) => {
    const e = form.formState.errors[field];
    return e?.message ? <p className="mt-1 text-xs text-red-400">{String(e.message)}</p> : null;
  };

  const inputClass = "border-yellow-400/20 bg-black text-white placeholder:text-gray-600";
  const selectWrap = "grid gap-2";

  return (
    <div className="min-h-screen bg-black">
      <SEO
        title="Join the Guild — Accredited Talent Network Application | Photo Studio"
        description="Apply to the Accredited Talent Network: camera audit, dual-card verification, ethics sign-off, and listing in the public directory. Applications reviewed within 5 business days."
        canonical="/join-guild"
        keywords="join photography guild Pakistan, photographer accreditation Sialkot, videographer certification apply, PCP standard application, women's wing photographer apply"
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Join the Guild", path: "/join-guild" },
        ]}
      />

      <section className="relative overflow-hidden border-b border-yellow-400/10 bg-black">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(250,204,21,0.08),transparent_55%)]"
          aria-hidden="true"
        />
        <div className="relative container mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex items-center gap-2 rounded-full border border-yellow-400/30 bg-yellow-400/[0.06] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-yellow-400">
              <UserPlus className="h-3.5 w-3.5" aria-hidden="true" />
              Guild Intake
            </p>
            <h1 className="mt-6 font-playfair text-4xl font-bold leading-tight text-white sm:text-5xl">
              Apply to the guild
            </h1>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-gray-400">
              One form produces a unified audit document — identity, accreditation, technical audit,
              and ethics sign-off. It reaches the desk by email, or by WhatsApp if you prefer.
              Complete submissions are reviewed within 5 business days.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-black">
        <div className="container mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
          {submitState === "sent" ? (
            <Card className="border-yellow-400/25 bg-white/[0.02]">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 font-playfair text-2xl text-white">
                  <CheckCircle2 className="h-6 w-6 text-yellow-400" aria-hidden="true" />
                  Application received
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm leading-relaxed text-gray-400">
                  Your guild intake document has been sent to the desk. The audit team reviews
                  complete submissions within <strong className="text-gray-200">5 business days</strong>{" "}
                  and will contact you on the number you provided to schedule the camera audit.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Button asChild className="bg-yellow-400 text-black hover:bg-yellow-300">
                    <Link to="/institute">Read the PCP Standard</Link>
                  </Button>
                  <Button
                    asChild
                    variant="outline"
                    className="border-yellow-400/40 text-yellow-300 hover:bg-yellow-400/10"
                  >
                    <Link to="/talent">See who's already accredited</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8" noValidate>
              {submitState === "error" && submitError ? (
                <div
                  role="alert"
                  className="flex items-start gap-3 rounded-lg border border-red-400/40 bg-red-400/[0.06] p-4"
                >
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-400" aria-hidden="true" />
                  <p className="text-sm text-red-200">{submitError}</p>
                </div>
              ) : null}

              {/* Identity & base */}
              <Card className="border-yellow-400/15 bg-white/[0.02]">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl text-white">
                    1 · Identity &amp; base
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className={selectWrap}>
                    <Label htmlFor="guild-name" className="text-sm text-gray-300">Full name *</Label>
                    <Input id="guild-name" className={inputClass} {...form.register("name")} />
                    {err("name")}
                  </div>
                  <div className={selectWrap}>
                    <Label htmlFor="guild-phone" className="text-sm text-gray-300">WhatsApp / mobile *</Label>
                    <Input
                      id="guild-phone"
                      type="tel"
                      placeholder="0301 1234567"
                      className={inputClass}
                      {...form.register("phone")}
                    />
                    {err("phone")}
                  </div>
                  <div className={selectWrap}>
                    <Label htmlFor="guild-email" className="text-sm text-gray-300">Email (optional)</Label>
                    <Input id="guild-email" type="email" className={inputClass} {...form.register("email")} />
                    {err("email")}
                  </div>
                  <Controller
                    control={form.control}
                    name="basedIn"
                    render={({ field }) => (
                      <div className={selectWrap}>
                        <Label className="text-sm text-gray-300">Based in *</Label>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className={`h-10 w-full ${inputClass}`}>
                            <SelectValue placeholder="Select your city" />
                          </SelectTrigger>
                          <SelectContent className="border-yellow-400/25 bg-gray-900 text-white">
                            {GUILD_CITY_OPTIONS.map((city) => (
                              <SelectItem key={city} value={city}>
                                {CITY_LABELS[city]}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {err("basedIn")}
                      </div>
                    )}
                  />
                  <div className={selectWrap}>
                    <Label htmlFor="guild-languages" className="text-sm text-gray-300">
                      Languages you work in *
                    </Label>
                    <Input
                      id="guild-languages"
                      placeholder="e.g. Urdu, Punjabi, English"
                      className={inputClass}
                      {...form.register("languagesSpoken")}
                    />
                    {err("languagesSpoken")}
                  </div>
                  <div className={`${selectWrap} md:col-span-2`}>
                    <Label htmlFor="guild-portfolio" className="text-sm text-gray-300">
                      Portfolio / reel links *
                    </Label>
                    <Textarea
                      id="guild-portfolio"
                      placeholder="One or more links to your strongest work"
                      className={inputClass}
                      {...form.register("portfolioLinks")}
                    />
                    {err("portfolioLinks")}
                  </div>
                </CardContent>
              </Card>

              {/* Accreditation */}
              <Card className="border-yellow-400/15 bg-white/[0.02]">
                <CardHeader>
                  <CardTitle className="font-playfair text-xl text-white">
                    2 · Accreditation
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Controller
                    control={form.control}
                    name="tierApplied"
                    render={({ field }) => (
                      <div className={selectWrap}>
                        <Label className="text-sm text-gray-300">Tier applying for *</Label>
                        <Select onValueChange={field.onChange} value={field.value}>
                          <SelectTrigger className={`h-10 w-full ${inputClass}`}>
                            <SelectValue placeholder="Select a tier" />
                          </SelectTrigger>
                          <SelectContent className="border-yellow-400/25 bg-gray-900 text-white">
                            {TIER_OPTIONS.map((t) => (
                              <SelectItem key={t.value} value={t.value}>
                                {t.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                        {field.value ? (
                          <p className="text-xs text-gray-500">
                            {TIER_OPTIONS.find((t) => t.value === field.value)?.hint}
                          </p>
                        ) : null}
                        {err("tierApplied")}
                      </div>
                    )}
                  />
                  <Controller
                    control={form.control}
                    name="categories"
                    render={({ field }) => (
                      <div className={selectWrap}>
                        <Label className="text-sm text-gray-300">Disciplines you work *</Label>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          {GUILD_CATEGORY_OPTIONS.map((category) => {
                            const checked = field.value?.includes(category) ?? false;
                            return (
                              <label
                                key={category}
                                className="flex cursor-pointer items-center gap-3 rounded-md border border-yellow-400/15 bg-black px-4 py-3 text-sm text-gray-300 transition-colors hover:border-yellow-400/40"
                              >
                                <Checkbox
                                  checked={checked}
                                  onCheckedChange={(v) => {
                                    const next = new Set(field.value ?? []);
                                    if (v === true) next.add(category);
                                    else next.delete(category);
                                    field.onChange(Array.from(next));
                                  }}
                                />
                                {CATEGORY_LABELS[category]}
                              </label>
                            );
                          })}
                        </div>
                        {err("categories")}
                      </div>
                    )}
                  />
                </CardContent>
              </Card>

              {/* Technical audit */}
              <Card className="border-yellow-400/15 bg-white/[0.02]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-playfair text-xl text-white">
                    <Camera className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                    3 · Technical audit
                  </CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  <div className={selectWrap}>
                    <Label htmlFor="guild-primary" className="text-sm text-gray-300">
                      Primary camera body *
                    </Label>
                    <Input
                      id="guild-primary"
                      placeholder="e.g. Sony A7 IV"
                      className={inputClass}
                      {...form.register("primaryCameraBody")}
                    />
                    {err("primaryCameraBody")}
                  </div>
                  <div className={selectWrap}>
                    <Label htmlFor="guild-backup" className="text-sm text-gray-300">
                      Backup camera body *
                    </Label>
                    <Input
                      id="guild-backup"
                      placeholder="Redundant second body (hard requirement)"
                      className={inputClass}
                      {...form.register("backupCameraBody")}
                    />
                    {err("backupCameraBody")}
                  </div>
                  <div className={`${selectWrap} md:col-span-2`}>
                    <Controller
                      control={form.control}
                      name="dualCardRecording"
                      render={({ field }) => (
                        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-yellow-400/20 bg-black px-4 py-3">
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={(v) => field.onChange(v === true)}
                            aria-describedby="guild-dual-card-hint"
                          />
                          <span>
                            <span className="block text-sm text-gray-200">
                              I record to dual cards on every paid shoot *
                            </span>
                            <span id="guild-dual-card-hint" className="mt-0.5 block text-xs text-gray-500">
                              Dual-card redundant recording is a hard requirement of the PCP Standard.
                            </span>
                          </span>
                        </label>
                      )}
                    />
                    {err("dualCardRecording")}
                  </div>
                  <div className={`${selectWrap} md:col-span-2`}>
                    <Label htmlFor="guild-lenses" className="text-sm text-gray-300">Lens set *</Label>
                    <Input
                      id="guild-lenses"
                      placeholder="e.g. 24-70 f/2.8, 85 f/1.8, 70-200 f/4"
                      className={inputClass}
                      {...form.register("lensesSummary")}
                    />
                    {err("lensesSummary")}
                  </div>
                  <div className={`${selectWrap} md:col-span-2`}>
                    <Label htmlFor="guild-lighting" className="text-sm text-gray-300">
                      Lighting manifest (optional)
                    </Label>
                    <Textarea
                      id="guild-lighting"
                      placeholder="Strobes, LEDs, modifiers — what you own and operate"
                      className={inputClass}
                      {...form.register("lightingManifest")}
                    />
                    {err("lightingManifest")}
                  </div>
                  <Controller
                    control={form.control}
                    name="droneOperator"
                    render={({ field }) => (
                      <label className="flex cursor-pointer items-start gap-3 rounded-md border border-yellow-400/15 bg-black px-4 py-3">
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={(v) => field.onChange(v === true)}
                        />
                        <span className="text-sm text-gray-300">
                          I operate a drone for paid work
                        </span>
                      </label>
                    )}
                  />
                  {values.droneOperator ? (
                    <Controller
                      control={form.control}
                      name="caaClearance"
                      render={({ field }) => (
                        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-yellow-400/15 bg-black px-4 py-3">
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={(v) => field.onChange(v === true)}
                          />
                          <span className="text-sm text-gray-300">
                            I hold CAA clearance for drone operations
                          </span>
                        </label>
                      )}
                    />
                  ) : (
                    <div aria-hidden="true" />
                  )}
                </CardContent>
              </Card>

              {/* Affiliation & ethics */}
              <Card className="border-yellow-400/15 bg-white/[0.02]">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-playfair text-xl text-white">
                    <ShieldCheck className="h-5 w-5 text-yellow-400" aria-hidden="true" />
                    4 · Affiliation &amp; ethics
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <Controller
                      control={form.control}
                      name="associationMember"
                      render={({ field }) => (
                        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-yellow-400/15 bg-black px-4 py-3">
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={(v) => field.onChange(v === true)}
                          />
                          <span className="text-sm text-gray-300">
                            I am a member of the All Sialkot Videography &amp; Photography
                            Association
                          </span>
                        </label>
                      )}
                    />
                    <Controller
                      control={form.control}
                      name="womensWing"
                      render={({ field }) => (
                        <label className="flex cursor-pointer items-start gap-3 rounded-md border border-rose-400/20 bg-rose-400/[0.03] px-4 py-3">
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={(v) => field.onChange(v === true)}
                          />
                          <span className="text-sm text-gray-300">
                            Apply through the Women's Wing (all-female crews)
                          </span>
                        </label>
                      )}
                    />
                  </div>
                  <Controller
                    control={form.control}
                    name="codeOfConduct"
                    render={({ field }) => (
                      <label className="flex cursor-pointer items-start gap-3 rounded-md border border-yellow-400/20 bg-black px-4 py-3">
                        <Checkbox
                          checked={field.value}
                          onCheckedChange={(v) => field.onChange(v === true)}
                        />
                        <span className="text-sm text-gray-300">
                          I accept the guild code of conduct: honest portfolios, punctual delivery,
                          client media confidentiality, and safe-set conduct on every booking. *
                        </span>
                      </label>
                    )}
                  />
                  {err("codeOfConduct")}
                  <div className={selectWrap}>
                    <Label htmlFor="guild-message" className="text-sm text-gray-300">
                      Anything else the desk should know? (optional)
                    </Label>
                    <Textarea
                      id="guild-message"
                      placeholder="Availability, references, questions about the audit…"
                      className={inputClass}
                      {...form.register("message")}
                    />
                    {err("message")}
                  </div>
                </CardContent>
              </Card>

              {/* Submit */}
              <div className="flex flex-col items-center gap-4">
                <Button
                  type="submit"
                  disabled={submitState === "sending"}
                  className="bg-yellow-400 px-8 py-4 text-base font-semibold text-black hover:bg-yellow-300"
                >
                  {submitState === "sending" ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" aria-hidden="true" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-5 w-5" aria-hidden="true" />
                      Submit guild application
                    </>
                  )}
                </Button>
                <p className="text-xs text-gray-500">
                  Email trouble? The same audit document is compiled for WhatsApp —
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-1 text-yellow-400 underline-offset-2 hover:underline"
                  >
                    submit via WhatsApp instead
                  </a>
                  .
                </p>
              </div>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

// Re-render the WhatsApp link on every keystroke without a page-level state pump.
function watchAll(form: { watch: () => JoinGuildFormValues }) {
  return form.watch();
}
