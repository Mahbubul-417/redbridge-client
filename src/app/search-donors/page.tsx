
"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";

interface Donor {
    _id: string;
    name: string;
    image?: string;
    bloodGroup: string;
    district: string;
    upazila: string;
}

interface Locations {
    districts: string[];
    upazilas: string[];
}

const bloodGroups = [
    "A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-",
];

export default function SearchDonorsPage() {
    const [locations, setLocations] = useState<Locations>({
        districts: [],
        upazilas: [],
    });

    const [bloodGroup, setBloodGroup] = useState("");
    const [district, setDistrict] = useState("");
    const [upazila, setUpazila] = useState("");

    const [donors, setDonors] = useState<Donor[]>([]);
    const [hasSearched, setHasSearched] = useState(false);
    const [loadingLocations, setLoadingLocations] = useState(true);
    const [searching, setSearching] = useState(false);

    useEffect(() => {
        api.get("/users/locations")
            .then((response) => {
                setLocations(response.data.data);
            })
            .catch(() => {
                toast.error("Failed to load locations.");
            })
            .finally(() => {
                setLoadingLocations(false);
            });
    }, []);

    const handleSearch = async (
        event: React.FormEvent<HTMLFormElement>
    ) => {
        event.preventDefault();

        if (!bloodGroup || !district || !upazila) {
            toast.error("Please select all search fields.");
            return;
        }

        setSearching(true);
        setHasSearched(true);
        setDonors([]);

        try {
            const response = await api.get("/users/search", {
                params: {
                    bloodGroup,
                    district,
                    upazila,
                },
            });

            setDonors(response.data.data);
        } catch {
            toast.error("Failed to search donors.");
        } finally {
            setSearching(false);
        }
    };

    return (
        <main className="min-h-screen bg-gray-50 px-6 py-16">
            <div className="mx-auto max-w-5xl">
                <div className="mb-10 text-center">
                    <h1 className="text-3xl font-bold text-gray-900 md:text-4xl">
                        Find Blood Donors
                    </h1>
                    <p className="mt-3 text-gray-600">
                        Search for active donors by blood group and location.
                    </p>
                </div>

                <form
                    onSubmit={handleSearch}
                    className="grid gap-5 rounded-xl border bg-white p-6 shadow-sm md:grid-cols-4"
                >
                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Blood Group
                        </label>
                        <select
                            value={bloodGroup}
                            onChange={(event) => setBloodGroup(event.target.value)}
                            className="w-full rounded-lg border bg-white px-3 py-3 outline-none focus:border-red-500"
                            required
                        >
                            <option value="">Select blood group</option>
                            {bloodGroups.map((group) => (
                                <option key={group} value={group}>
                                    {group}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            District
                        </label>
                        <select
                            value={district}
                            onChange={(event) => setDistrict(event.target.value)}
                            disabled={loadingLocations}
                            className="w-full rounded-lg border bg-white px-3 py-3 outline-none focus:border-red-500 disabled:bg-gray-100"
                            required
                        >
                            <option value="">Select district</option>
                            {locations.districts.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block font-medium text-gray-700">
                            Upazila
                        </label>
                        <select
                            value={upazila}
                            onChange={(event) => setUpazila(event.target.value)}
                            disabled={loadingLocations}
                            className="w-full rounded-lg border bg-white px-3 py-3 outline-none focus:border-red-500 disabled:bg-gray-100"
                            required
                        >
                            <option value="">Select upazila</option>
                            {locations.upazilas.map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="flex items-end">
                        <button
                            type="submit"
                            disabled={searching || loadingLocations}
                            className="w-full rounded-lg bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                        >
                            {searching ? "Searching..." : "Search Donors"}
                        </button>
                    </div>
                </form>

                <section className="mt-10">
                    {searching && (
                        <p className="text-center text-gray-600">
                            Searching for donors...
                        </p>
                    )}

                    {!searching && hasSearched && donors.length === 0 && (
                        <p className="rounded-lg bg-white p-8 text-center text-gray-600 shadow-sm">
                            No donors found for your selected location and blood group.
                        </p>
                    )}

                    {!searching && donors.length > 0 && (
                        <>
                            <h2 className="mb-5 text-xl font-bold text-gray-900">
                                Search Results ({donors.length})
                            </h2>

                            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                                {donors.map((donor) => (
                                    <div
                                        key={donor._id}
                                        className="rounded-xl border bg-white p-6 shadow-sm"
                                    >
                                        <div className="mb-4 flex items-center gap-4">
                                            {donor.image ? (
                                                <img
                                                    src={donor.image}
                                                    alt={donor.name}
                                                    className="h-14 w-14 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-xl font-bold text-red-600">
                                                    {donor.name.charAt(0).toUpperCase()}
                                                </div>
                                            )}

                                            <div>
                                                <h3 className="font-bold text-gray-900">
                                                    {donor.name}
                                                </h3>
                                                <span className="font-semibold text-red-600">
                                                    {donor.bloodGroup}
                                                </span>
                                            </div>
                                        </div>

                                        <p className="text-sm text-gray-600">
                                            District: {donor.district}
                                        </p>
                                        <p className="mt-1 text-sm text-gray-600">
                                            Upazila: {donor.upazila}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </>
                    )}
                </section>
            </div>
        </main>
    );
}
