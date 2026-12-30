
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface UserProfile {
    name: string;
    email: string;
    image?: string;
    district?: string;
    upazila?: string;
    bloodGroup?: string;
}

const bloodGroups = [
    "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
];

export default function ProfilePage() {
    const [profile, setProfile] = useState<UserProfile>({
        name: "",
        email: "",
        image: "",
        district: "",
        upazila: "",
        bloodGroup: "",
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        let active = true;

        api.get("/users/profile")
            .then((response) => {
                if (active) {
                    setProfile(response.data.data);
                }
            })
            .catch(() => {
                if (active) {
                    toast.error("Failed to load profile.");
                }
            })
            .finally(() => {
                if (active) {
                    setLoading(false);
                }
            });

        return () => {
            active = false;
        };
    }, []);

    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
        const { name, value } = event.target;

        setProfile((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setSaving(true);

        try {
            const response = await api.patch("/users/profile", {
                name: profile.name,
                image: profile.image || "",
                district: profile.district || "",
                upazila: profile.upazila || "",
                bloodGroup: profile.bloodGroup || "",
            });

            setProfile(response.data.data);
            toast.success("Profile updated successfully!");
        } catch (error) {
            console.error(error);
            toast.error("Failed to update profile.");
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <main className="min-h-screen bg-gray-50 p-8 text-center">
                Loading profile...
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-12">
            <div className="mx-auto max-w-2xl rounded-xl border bg-white p-8 shadow-sm">
                <h1 className="mb-8 text-3xl font-bold text-gray-900">
                    My Profile
                </h1>

                <div className="mb-8 flex flex-col items-center">
                    {profile.image ? (
                        <img
                            src={profile.image}
                            alt="Profile avatar"
                            className="h-24 w-24 rounded-full border object-cover"
                        />
                    ) : (
                        <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-100 text-3xl font-bold text-red-600">
                            {profile.name?.charAt(0).toUpperCase() || "U"}
                        </div>
                    )}

                    <p className="mt-3 font-semibold text-gray-800">
                        {profile.name}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Full Name
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={profile.name || ""}
                            onChange={handleChange}
                            required
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Email
                        </label>
                        <input
                            type="email"
                            value={profile.email || ""}
                            disabled
                            className="w-full rounded-lg border bg-gray-100 px-4 py-3 text-gray-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Avatar URL
                        </label>
                        <input
                            type="url"
                            name="image"
                            value={profile.image || ""}
                            onChange={handleChange}
                            placeholder="https://example.com/avatar.jpg"
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            District
                        </label>
                        <input
                            type="text"
                            name="district"
                            value={profile.district || ""}
                            onChange={handleChange}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Upazila
                        </label>
                        <input
                            type="text"
                            name="upazila"
                            value={profile.upazila || ""}
                            onChange={handleChange}
                            className="w-full rounded-lg border px-4 py-3 outline-none focus:border-red-500"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Blood Group
                        </label>
                        <select
                            name="bloodGroup"
                            value={profile.bloodGroup || ""}
                            onChange={handleChange}
                            className="w-full rounded-lg border bg-white px-4 py-3 outline-none focus:border-red-500"
                        >
                            <option value="">Select blood group</option>
                            {bloodGroups.map((group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        disabled={saving}
                        className="w-full rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                        {saving ? "Saving..." : "Save Changes"}
                    </button>
                </form>
            </div>
        </main>
    );
}
