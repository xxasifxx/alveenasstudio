import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, Instagram, Mail, Star, Camera, Heart, Check, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { sendInquiryEmail } from '@/services/emailService';
import { getFormConfig, FORM_CONFIGS, type FieldDef } from '@/lib/contactFormSchemas';
import { CLIENT_TYPES, type ClientTypeId } from '@/lib/keywordGraph';

// Backwards-compatible package selection shape (set by PackageBuilder).
interface PackageSelection {
  eventType: string;
  tier: string;
  days: number;
  services: string[];
  estimatedPrice: number;
  priceRange: { min: number; max: number };
}

interface EnhancedContactSectionProps {
  audience?: string;
  /** Tunes the form fields to a specific persona pillar. Defaults to wedding. */
  clientType?: ClientTypeId;
  packageSelection?: PackageSelection;
  /** Pre-fill specific form fields (e.g. cityId, eventType from a long-tail landing). */
  initialValues?: Record<string, unknown>;
  onSubmit?: (formData: Record<string, unknown>) => void;
}

const WHATSAPP_NUMBER = '923275324081';

const formatValue = (v: unknown): string => {
  if (v === undefined || v === null || v === '') return '';
  if (Array.isArray(v)) return v.join(', ');
  if (typeof v === 'boolean') return v ? 'Yes' : 'No';
  return String(v);
};

const EnhancedContactSection: React.FC<EnhancedContactSectionProps> = ({
  audience = 'general',
  clientType = 'wedding',
  packageSelection,
  initialValues,
  onSubmit,
}) => {
  const { toast } = useToast();
  // Visitor may override the persona at any time. Tracked separately so a
  // wrong-pillar landing still converts without losing the SEO-tuned default.
  const [activeClientType, setActiveClientType] = useState<ClientTypeId>(clientType);
  const config = useMemo(() => getFormConfig(activeClientType), [activeClientType]);
  const personaSwitched = activeClientType !== clientType;

  // State holds raw values keyed by field name. Submit time runs zod.
  const [values, setValues] = useState<Record<string, unknown>>(() => ({ ...(initialValues ?? {}) }));
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // When the persona changes, drop fields not in the new schema so stale
  // values don't leak into a different zod parse. Common fields are kept.
  const switchPersona = (next: ClientTypeId) => {
    if (next === activeClientType) return;
    const nextConfig = FORM_CONFIGS[next];
    const allowed = new Set(nextConfig.fields.map((f) => f.name));
    setValues((prev) => {
      const carried: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(prev)) {
        if (allowed.has(k)) carried[k] = v;
      }
      return carried;
    });
    setErrors({});
    setActiveClientType(next);
  };

  const setField = (name: string, value: unknown) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: '' }));
  };

  const renderField = (f: FieldDef) => {
    const id = `field-${f.name}`;
    const err = errors[f.name];
    const labelEl = (
      <label htmlFor={id} className="block text-sm font-medium text-gray-300 mb-2">
        {f.label}{f.required && <span className="text-yellow-400 ml-1">*</span>}
      </label>
    );

    let control: React.ReactNode;
    if (f.kind === 'textarea') {
      control = (
        <Textarea
          id={id}
          value={(values[f.name] as string) ?? ''}
          maxLength={f.maxLength}
          onChange={(e) => setField(f.name, e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder={f.placeholder}
          rows={4}
        />
      );
    } else if (f.kind === 'checkbox') {
      control = (
        <label htmlFor={id} className="inline-flex items-center gap-2 text-gray-200 text-sm cursor-pointer">
          <input
            id={id}
            type="checkbox"
            checked={!!values[f.name]}
            onChange={(e) => setField(f.name, e.target.checked)}
            className="h-4 w-4 rounded border-gray-500 bg-gray-700 accent-yellow-500"
          />
          <span>{f.label}</span>
        </label>
      );
    } else if (f.kind === 'select') {
      control = (
        <select
          id={id}
          value={(values[f.name] as string) ?? ''}
          onChange={(e) => setField(f.name, e.target.value || undefined)}
          className="w-full bg-gray-700 border border-gray-600 text-white rounded-md px-3 py-2"
        >
          <option value="">Select…</option>
          {f.options?.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    } else if (f.kind === 'multiselect') {
      const selected = (values[f.name] as string[]) ?? [];
      control = (
        <div className="flex flex-wrap gap-2">
          {f.options?.map((o) => {
            const active = selected.includes(o.value);
            return (
              <button
                key={o.value}
                type="button"
                onClick={() => {
                  setField(
                    f.name,
                    active ? selected.filter((s) => s !== o.value) : [...selected, o.value],
                  );
                }}
                className={`px-3 py-1.5 rounded-full text-xs border transition ${
                  active
                    ? 'bg-yellow-500/20 border-yellow-500 text-yellow-300'
                    : 'bg-gray-700 border-gray-600 text-gray-200 hover:border-yellow-500/60'
                }`}
              >
                {active && <Check className="inline h-3 w-3 mr-1" />}
                {o.label}
              </button>
            );
          })}
        </div>
      );
    } else {
      control = (
        <Input
          id={id}
          type={f.kind === 'tel' ? 'tel' : f.kind === 'email' ? 'email' : f.kind === 'date' ? 'date' : f.kind === 'number' ? 'number' : 'text'}
          value={(values[f.name] as string) ?? ''}
          maxLength={f.maxLength}
          onChange={(e) => setField(f.name, e.target.value)}
          className="bg-gray-700 border-gray-600 text-white"
          placeholder={f.placeholder}
          required={f.required}
          autoComplete={f.kind === 'tel' ? 'tel' : f.kind === 'email' ? 'email' : 'off'}
        />
      );
    }

    return (
      <div key={f.name} className={f.half ? '' : 'md:col-span-2'}>
        {f.kind !== 'checkbox' && labelEl}
        {control}
        {err && <p className="mt-1 text-xs text-red-400">{err}</p>}
      </div>
    );
  };

  const buildWhatsAppMessage = (parsed: Record<string, unknown>) => {
    const lines: string[] = [config.whatsappIntro, ''];
    lines.push(`Inquiry type: ${config.title}`);
    if (parsed.name) lines.push(`Name: ${parsed.name}`);
    if (parsed.phone) lines.push(`Phone: ${parsed.phone}`);
    if (parsed.cityId) lines.push(`City: ${parsed.cityId}`);
    if (packageSelection) {
      lines.push('', '📋 PCP PRODUCTION BRIEF');
      lines.push(`• Production: ${packageSelection.eventType}`);
      lines.push(`• Crew Tier: ${packageSelection.tier}`);
      lines.push(`• Coverage: ${packageSelection.days} day(s)`);
      lines.push(`• Add-ons: ${packageSelection.services.length ? packageSelection.services.join(' / ') : 'None'}`);
      lines.push(`• Budget Indication: PKR ${packageSelection.estimatedPrice.toLocaleString()}`);
    }
    // Only relevant fields, never raw boolean false noise.
    for (const f of config.fields) {
      if (['name', 'phone', 'email', 'cityId'].includes(f.name)) continue;
      const v = parsed[f.name];
      if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) continue;
      lines.push(`${f.label}: ${formatValue(v)}`);
    }
    return encodeURIComponent(lines.join('\n').slice(0, 1800));
  };

  const handleWhatsApp = () => {
    // Validate enough to make the WhatsApp message useful, but don't block if user
    // wants to chat directly.
    const intro = encodeURIComponent(config.whatsappIntro);
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${intro}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const candidate = { ...values, clientType: activeClientType };
      const result = config.schema.safeParse(candidate);
      if (!result.success) {
        const fieldErrors: Record<string, string> = {};
        for (const issue of result.error.issues) {
          const key = issue.path[0];
          if (typeof key === 'string' && !fieldErrors[key]) {
            fieldErrors[key] = issue.message;
          }
        }
        setErrors(fieldErrors);
        toast({
          title: 'Please fix the highlighted fields',
          description: 'A few entries need attention before we can send this.',
          variant: 'destructive',
        });
        return;
      }

      const parsed = result.data as Record<string, unknown>;

      // Build a flat string for the email service.
      const detailLines = config.fields
        .filter((f) => !['name', 'phone', 'email', 'cityId', 'message'].includes(f.name))
        .map((f) => {
          const v = parsed[f.name];
          if (v === undefined || v === null || v === '' || (Array.isArray(v) && v.length === 0)) return null;
          return `${f.label}: ${formatValue(v)}`;
        })
        .filter(Boolean)
        .join(' | ');

      const emailData = {
        name: String(parsed.name ?? ''),
        email: String(parsed.email ?? ''),
        phone: String(parsed.phone ?? ''),
        eventType: String(
          parsed.eventType ?? parsed.sessionType ?? parsed.propertyType ??
          parsed.shootType ?? parsed.eventKind ?? clientType,
        ),
        eventDate: String(parsed.eventDate ?? parsed.deliveryDeadline ?? ''),
        message: String(parsed.message ?? ''),
        budget: packageSelection ? `₨${packageSelection.estimatedPrice.toLocaleString()}` : '',
        source: `Contact (${activeClientType}${personaSwitched ? ` ← ${clientType}` : ''}) — ${audience}`,
        packageDetails: packageSelection
          ? `Package: ${packageSelection.tier} - ${packageSelection.eventType}, ${packageSelection.days} days`
          : detailLines || 'General inquiry',
      };

      const sendResult = await sendInquiryEmail(emailData);
      if (!sendResult.success) throw new Error(sendResult.message);

      onSubmit?.(parsed);
      toast({ title: 'Inquiry sent', description: sendResult.message });
      setValues({});
    } catch {
      toast({
        title: 'Submission error',
        description: 'Please try WhatsApp or call directly for immediate assistance.',
        variant: 'destructive',
        action: (
          <Button onClick={handleWhatsApp} variant="outline" size="sm">
            WhatsApp
          </Button>
        ),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 md:px-8 bg-gradient-to-br from-black via-gray-900 to-black relative overflow-hidden">
      <div className="absolute top-20 right-20 w-40 h-40 border border-yellow-400/10 rounded-full" aria-hidden="true" />
      <div className="absolute bottom-20 left-20 w-28 h-28 border-2 border-yellow-400/15 rounded-full" aria-hidden="true" />

      <div className="max-w-6xl mx-auto relative">
        <div className="text-center mb-12">
          <motion.h2
            className="text-4xl md:text-5xl font-ballet gold-text-gradient mb-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {config.title}
          </motion.h2>
          <p className="text-lg text-gray-300 font-playfair italic max-w-3xl mx-auto">
            {config.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {packageSelection && (
              <Card className="mb-6 bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Star className="h-5 w-5 text-yellow-400" />
                    Your selected package
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold gold-text-gradient">{packageSelection.tier}</div>
                      <div className="text-gray-300 text-sm">{packageSelection.eventType}</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">₨{packageSelection.estimatedPrice.toLocaleString()}</div>
                      <div className="text-gray-300 text-sm">Estimated</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">
                        {packageSelection.days} {packageSelection.days === 1 ? 'Day' : 'Days'}
                      </div>
                      <div className="text-gray-300 text-sm">Coverage</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Contact information</CardTitle>
              </CardHeader>
              <CardContent>
                {/* Persona switcher — lets visitor change the form's client type */}
                <div className="mb-6 p-4 rounded-lg border border-yellow-400/20 bg-black/30">
                  <div className="flex items-center gap-2 mb-3 text-yellow-300/90 text-xs uppercase tracking-widest">
                    <Users className="h-3.5 w-3.5" />
                    <span>I'm here for…</span>
                    {personaSwitched && (
                      <button
                        type="button"
                        onClick={() => switchPersona(clientType)}
                        className="ml-auto text-[11px] normal-case tracking-normal text-gray-400 hover:text-yellow-300 underline-offset-2 hover:underline"
                      >
                        reset
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {CLIENT_TYPES.map((ct) => {
                      const active = ct.id === activeClientType;
                      return (
                        <button
                          key={ct.id}
                          type="button"
                          onClick={() => switchPersona(ct.id)}
                          aria-pressed={active}
                          className={`px-3 py-1.5 rounded-full text-xs border transition ${
                            active
                              ? 'bg-yellow-500/20 border-yellow-500 text-yellow-300'
                              : 'bg-gray-700/60 border-gray-600 text-gray-200 hover:border-yellow-500/60'
                          }`}
                        >
                          {ct.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4" noValidate>
                  {config.fields.map(renderField)}
                  <div className="md:col-span-2">
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-600 hover:to-yellow-700 text-black font-semibold py-3"
                    >
                      {isSubmitting ? (
                        <>
                          <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-black mr-2 inline-block" />
                          Submitting…
                        </>
                      ) : (
                        <><Mail className="mr-2 h-4 w-4" />{config.ctaLabel}</>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Quick contact + trust */}
          <div className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader><CardTitle className="text-white">Quick contact</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <Button onClick={handleWhatsApp} className="w-full bg-green-600 hover:bg-green-700 text-white">
                  <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp now
                </Button>
                <Button
                  onClick={() => window.open('tel:+923275324081', '_self')}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <Phone className="mr-2 h-4 w-4" /> Call directly
                </Button>
                <Button
                  onClick={() => window.open('https://instagram.com/alveenaasif', '_blank', 'noopener,noreferrer')}
                  className="w-full bg-gradient-to-r from-pink-500 to-purple-600 hover:from-pink-600 hover:to-purple-700 text-white"
                >
                  <Instagram className="mr-2 h-4 w-4" /> View portfolio
                </Button>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="pt-6">
                <div className="text-center space-y-3">
                  <div className="flex justify-center items-center gap-2">
                    <Heart className="h-5 w-5 text-red-400" />
                    <span className="text-white font-semibold">44+ happy families</span>
                  </div>
                  <div className="flex justify-center items-center gap-2">
                    <Camera className="h-5 w-5 text-yellow-400" />
                    <span className="text-white font-semibold">3+ years experience</span>
                  </div>
                  <p className="text-gray-300 text-sm italic">
                    Trusted across Lahore, Islamabad and Rawalpindi for capturing life's defining moments.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EnhancedContactSection;
