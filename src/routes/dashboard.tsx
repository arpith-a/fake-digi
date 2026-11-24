import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { X, Accessibility } from "lucide-react";
import { loadUser, type UserData } from "@/lib/user-store";
import digilockerLogo from "@/assets/digilocker-logo.jpg";
import poweredByDigilocker from "@/assets/powered-by-digilocker.jpg";
import govBanner from "@/assets/gov-india-banner.jpg";
import ashokaEmblem from "@/assets/ashoka-emblem.jpg";
import aadhaarLogo from "@/assets/aadhaar-logo.png";

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState<UserData | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const u = loadUser();
    if (!u) {
      navigate({ to: "/" });
      return;
    }
    setUser(u);
  }, [navigate]);

  if (!user) return null;

  const maskedAadhaar = "xxxxxxxx" + user.aadhaar.slice(-4);

  return (
    <div className="min-h-screen bg-[#0b0b0d] text-white">
      <div className="mx-auto max-w-3xl px-4 py-5 sm:px-5 sm:py-6">
        {/* Header logo row */}
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <img src={ashokaEmblem} alt="Emblem" className="h-10 sm:h-12 w-auto bg-white p-1" />
          <img src={digilockerLogo} alt="DigiLocker" className="h-10 sm:h-12 w-auto bg-white p-1" />
        </div>

        {/* Greeting */}
        <h1 className="mt-5 sm:mt-6 text-xl sm:text-2xl font-semibold">Welcome, {user.fullName} !</h1>
        <p className="mt-3 text-sm text-white/70 leading-relaxed">
          DigiLocker 'Issued Documents' are at par with original documents as per IT ACT, 2000
        </p>

        {/* Issued Documents */}
        <div className="mt-7 sm:mt-8 flex items-center justify-between">
          <h2 className="text-base sm:text-lg font-bold">Your Issued Documents</h2>
          <button className="text-sm text-blue-400 hover:underline">View All (2)</button>
        </div>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            onClick={() => setModalOpen(true)}
            className="text-left bg-[#141418] border border-white/5 p-4 sm:p-5 hover:border-orange-500/60 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 bg-white grid place-items-center shrink-0">
                <img src={aadhaarLogo} alt="Aadhaar" className="h-14 w-14 object-contain" />
              </div>
              <div className="min-w-0">
                <p className="font-semibold">Aadhaar Card</p>
                <p className="text-xs text-white/60 mt-1 tracking-widest">************</p>
                <p className="text-xs text-white/50 mt-2">Unique Identification...</p>
              </div>
            </div>
          </button>
        </div>

        <div className="mt-8 sm:mt-10">
          <h2 className="text-base sm:text-lg font-bold">New in DigiLocker</h2>
          <div className="mt-4 h-32 sm:h-40 bg-gradient-to-br from-purple-800/40 to-teal-700/40 border border-white/5" />
        </div>
      </div>

      {/* Floating accessibility button */}
      <button className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 h-12 w-12 rounded-full bg-violet-600 grid place-items-center shadow-lg">
        <Accessibility className="h-6 w-6" />
      </button>

      {modalOpen && (
        <AadhaarModal user={user} maskedAadhaar={maskedAadhaar} onClose={() => setModalOpen(false)} />
      )}
    </div>
  );
}

function AadhaarModal({
  user,
  maskedAadhaar,
  onClose,
}: {
  user: UserData;
  maskedAadhaar: string;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 grid place-items-center p-3 sm:p-4 animate-in fade-in"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg bg-[#0b0b0d] text-white overflow-hidden border border-white/10 shadow-2xl max-h-[95vh] overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 h-8 w-8 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 z-10"
          aria-label="Close"
        >
          <X className="h-4 w-4" />
        </button>


        <div className="p-4 sm:p-5">
          <h3 className="text-violet-400 text-base sm:text-lg font-semibold">Welcome, {user.fullName} !</h3>

          {/* Gov of India banner */}
          <div className="mt-4">
            <img src={govBanner} alt="Government of India" className="w-full h-auto" />
          </div>

          {/* Photo + details */}
          <div className="mt-5 flex gap-3 sm:gap-4">
            <div className="h-28 w-20 sm:h-32 sm:w-24 border border-white/20 bg-neutral-800 overflow-hidden shrink-0">
              {user.photoDataUrl ? (
                <img src={user.photoDataUrl} alt="User" className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full grid place-items-center text-xs text-white/40">No photo</div>
              )}
            </div>
            <div className="flex-1 min-w-0 space-y-1 text-sm">
              <p className="font-medium truncate">{user.fullName}</p>
              <p>{user.dob}</p>
              <p>{user.gender}</p>
              <p className="pt-2 font-bold tracking-wider">{maskedAadhaar}</p>
            </div>
            <img
              src={poweredByDigilocker}
              alt="Powered by DigiLocker"
              className="h-8 sm:h-10 w-auto self-start shrink-0"
            />
          </div>

          {/* Address */}
          <div className="mt-5">
            <p className="font-bold text-sm">Address</p>
            <p className="text-sm mt-1 text-white/90 whitespace-pre-wrap break-words">{user.address}</p>
          </div>
        </div>

        {/* Footer banner */}
        <div className="bg-white text-black py-3 text-center font-semibold">
          मेरा <span className="text-red-600">आधार</span>, मेरी पहचान
        </div>
      </div>
    </div>
  );
}
