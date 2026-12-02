import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { copy } from '@/i18n';

const C = copy({
  en: {
    title: 'About the images',
    body: 'All images on this site are examples, created as creative inspiration. They are not our client work. Our actual portfolio is available on request.',
    ok: 'Understood',
  },
  ur: {
    title: 'تصاویر کے بارے میں',
    body: 'اس سائٹ کی تمام تصاویر مثال کے طور پر ہیں، تخلیقی حوالے کے لیے بنائی گئی ہیں۔ یہ ہمارے کلائنٹس کا کام نہیں۔ ہمارا اصل پورٹ فولیو آپ کے کہنے پر بھیج دیا جائے گا۔',
    ok: 'ٹھیک ہے',
  },
});

const KEY = 'ds-imagery-notice-seen';

export default function ImageryNotice() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    try { if (!sessionStorage.getItem(KEY)) setOpen(true); } catch { setOpen(true); }
  }, []);
  const close = () => {
    setOpen(false);
    try { sessionStorage.setItem(KEY, '1'); } catch { /* ignore */ }
  };
  return (
    <Dialog open={open} onOpenChange={(o) => !o && close()}>
      <DialogContent className="max-w-md rounded-none border-ds-gold/40 bg-ds-paper p-8">
        <DialogTitle className="font-display text-2xl font-normal text-ds-ink">{C.title}</DialogTitle>
        <DialogDescription className="font-work text-sm leading-relaxed text-ds-ink/80">{C.body}</DialogDescription>
        <button type="button" onClick={close} className="mt-2 justify-self-start bg-ds-gold px-6 py-3 font-work text-sm text-ds-ink hover:bg-ds-gold/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ds-ink">{C.ok}</button>
      </DialogContent>
    </Dialog>
  );
}
