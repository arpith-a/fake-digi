import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState, type FormEvent, type ChangeEvent } from "react";
import { User, ArrowRight } from "lucide-react";
import { saveUser } from "@/lib/user-store";

export const Route = createFileRoute("/")({
  component: FormPage,
});

function FormPage() {
  const navigate = useNavigate();
  const [photoDataUrl, setPhotoDataUrl] = useState<string>("");
  const [fullName, setFullName] = useState("");
  const [gender, setGender] = useState("");
  const [dob, setDob] = useState("");
  const [address, setAddress] = useState("");
  const [aadhaar, setAadhaar] = useState("");
  const [error, setError] = useState("");

  const handlePhoto = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhotoDataUrl(String(reader.result ?? ""));
    reader.readAsDataURL(file);
  };

  const handleAadhaar = (e: ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 12);
    setAadhaar(digits);
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (aadhaar.length !== 12) {
      setError("Aadhaar number must be exactly 12 digits.");
      return;
    }
    if (!fullName || !gender || !dob || !address) {
      setError("Please fill in all fields.");
      return;
    }
    setError("");
    saveUser({ fullName, gender, dob, address, aadhaar, photoDataUrl });
    navigate({ to: "/dashboard" });
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="h-8 w-full bg-neutral-900" />
      <form
        onSubmit={onSubmit}
        className="mx-auto max-w-xl px-6 py-8 space-y-6 text-neutral-900"
      >
        <div className="space-y-3">
          <label className="block text-sm font-bold">Upload Photo</label>
          <div className="rounded-md border border-neutral-200 bg-slate-50 px-3 py-2">
            <input
              type="file"
              accept="image/*"
              onChange={handlePhoto}
              className="text-sm"
            />
          </div>
          <div className="h-20 w-20 rounded-full border-2 border-dashed border-neutral-300 bg-slate-100 grid place-items-center overflow-hidden">
            {photoDataUrl ? (
              <img src={photoDataUrl} alt="Preview" className="h-full w-full object-cover" />
            ) : (
              <User className="h-9 w-9 text-neutral-400" />
            )}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold">Full Name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Arpith A"
            className="w-full rounded-md border border-neutral-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            maxLength={100}
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold">Gender</label>
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="w-full rounded-md border border-neutral-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          >
            <option value="">Select</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold">Date of Birth</label>
          <input
            type="date"
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            placeholder="dd-mm-yyyy"
            className="w-full rounded-md border border-neutral-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold">Address</label>
          <textarea
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="Enter your full address"
            rows={3}
            maxLength={500}
            className="w-full rounded-md border border-neutral-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500 resize-y"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-sm font-bold">Aadhaar Number</label>
          <input
            type="text"
            inputMode="numeric"
            value={aadhaar}
            onChange={handleAadhaar}
            placeholder="Enter 12-digit Aadhaar number"
            className="w-full rounded-md border border-neutral-200 bg-slate-50 px-3 py-2.5 text-sm outline-none focus:border-blue-500 tracking-wider"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          className="w-full rounded-md bg-blue-600 hover:bg-blue-700 transition-colors py-3.5 text-white font-semibold text-base flex items-center justify-center gap-2"
        >
          <ArrowRight className="h-5 w-5" />
          Continue to Dashboard
        </button>
      </form>
    </div>
  );
}
