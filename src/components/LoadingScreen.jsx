import { cn } from "@/utils/cn";

export const LoadingScreen = ({ message = "Loading..." }) => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-muted/40 to-background">
      <div className="flex flex-col items-center gap-4 animate-fade-in">
        <div className="relative">
          <div
            className={cn(
              "h-16 w-16 rounded-full border-4 border-primary/20 border-t-primary",
              "animate-spin drop-shadow-[0_0_18px_rgba(59,130,246,0.45)]"
            )}
          />
          <div className="absolute inset-1 rounded-full bg-gradient-to-br from-primary/10 via-transparent to-primary/5 blur-sm" />
        </div>
        <p className="text-sm text-muted-foreground tracking-wide">{message}</p>
      </div>
    </div>
  );
};

export default LoadingScreen;

