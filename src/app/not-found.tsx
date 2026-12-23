import { notFoundContent } from "@/content/pages";
import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="py-24 sm:py-32">
      <div className="mx-auto max-w-xl px-4 text-center space-y-5">
        <h1 className="text-3xl font-bold text-ink sm:text-4xl">
          {notFoundContent.headline}
        </h1>
        <p className="text-base text-mute">{notFoundContent.subheadline}</p>
        <div className="pt-2">
          <Button href={notFoundContent.ctaHref} variant="primary">
            {notFoundContent.ctaLabel}
          </Button>
        </div>
      </div>
    </div>
  );
}
