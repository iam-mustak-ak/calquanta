"use client";

import JsBarcode from "jsbarcode";
import { jsPDF } from "jspdf";
import {
    ArrowLeft,
    Barcode,
    Check,
    Copy,
    Download,
    Plus,
    Printer,
    Save,
    Search,
    Sliders,
    Sparkles,
    Trash2,
} from "@/components/content-icons";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";

// Form Interfaces
interface CustomFieldDef {
    id: string;
    label: string;
    type: "text" | "number" | "date";
}

interface ProductConfig {
    name: string;
    sku: string; // The encoded value
    price: string;
    currency: string;
    brand: string;
    category: string;
    stock: string;
    description: string;
    customFields: Record<string, string>;
}

interface BarcodeConfig {
    format:
        | "CODE128"
        | "EAN13"
        | "EAN8"
        | "UPC"
        | "CODE39"
        | "ITF14"
        | "pharmacode"
        | "codabar";
    width: number; // multiplier 1 - 4
    height: number; // 30 - 150
    lineColor: string;
    background: string;
    displayValue: boolean;
    fontSize: number;
    font: "monospace" | "sans-serif" | "serif";
    textPosition: "bottom" | "top";
    textAlign: "left" | "center" | "right";
    textMargin: number;
    margin: number;
}

interface InventoryItem {
    id: string;
    product: ProductConfig;
    barcode: BarcodeConfig;
    createdAt: string;
}

const DEFAULT_BARCODE_CONFIG: BarcodeConfig = {
    format: "CODE128",
    width: 2,
    height: 70,
    lineColor: "#000000",
    background: "#ffffff",
    displayValue: true,
    fontSize: 14,
    font: "monospace",
    textPosition: "bottom",
    textAlign: "center",
    textMargin: 6,
    margin: 10,
};

const DEFAULT_PRODUCT: ProductConfig = {
    name: "Premium Wireless Headphones",
    sku: "WHP-10492-X",
    price: "89.99",
    currency: "$",
    brand: "AeroSound",
    category: "Electronics",
    stock: "45",
    description:
        "Noise cancelling Bluetooth 5.2 headphones with 40hr battery life.",
    customFields: {},
};

export function BarcodeGenerator() {
    // Mode State
    const [mode, setMode] = useState<"simple" | "product">("simple");
    const [activeTab, setActiveTab] = useState<
        "generator" | "inventory" | "custom_fields"
    >("generator");
    const [simpleText, setSimpleText] = useState("CALQUANTA-128");
    const [simpleLabelTitle, setSimpleLabelTitle] = useState("Custom Barcode Label");
    const [simpleShowHeader, setSimpleShowHeader] = useState(true);
    const [simpleShowFooter, setSimpleShowFooter] = useState(true);

    // Core States
    const [product, setProduct] = useState<ProductConfig>(DEFAULT_PRODUCT);
    const [barcodeConfig, setBarcodeConfig] = useState<BarcodeConfig>(
        DEFAULT_BARCODE_CONFIG,
    );
    const [customFields, setCustomFields] = useState<CustomFieldDef[]>([]);
    const [inventory, setInventory] = useState<InventoryItem[]>([]);

    // UI Helpers
    const [error, setError] = useState<string | null>(null);
    const [isValid, setIsValid] = useState(true);
    const [copiedLabel, setCopiedLabel] = useState<string | null>(null);
    const [searchTerm, setSearchTerm] = useState("");
    const [isSaving, setIsSaving] = useState(false);

    // Inline Custom Field States
    const [isAddingFieldInline, setIsAddingFieldInline] = useState(false);
    const [inlineLabel, setInlineLabel] = useState("");
    const [inlineType, setInlineType] = useState<"text" | "number" | "date">("text");

    // Refs
    const barcodeRef = useRef<SVGSVGElement | null>(null);
    const labelPreviewRef = useRef<HTMLDivElement | null>(null);

    // Label Visibility Settings
    const [visibleFields, setVisibleFields] = useState({
        name: true,
        price: true,
        brand: true,
        category: true,
        stock: false,
        customFields: true,
    });

    // Custom Fields Def State Management
    /* eslint-disable react-hooks/set-state-in-effect */
    useEffect(() => {
        const savedDefs = localStorage.getItem(
            "calquanta-barcode-custom-fields",
        );
        if (savedDefs) {
            try {
                setCustomFields(JSON.parse(savedDefs));
            } catch {
                // Fail silently and use empty/seed
            }
        } else {
            // Seed default custom fields for premium experience
            const seeds: CustomFieldDef[] = [
                { id: "cf_expiry_date", label: "Expiry Date", type: "date" },
                { id: "cf_bin_location", label: "Bin Location", type: "text" },
            ];
            setCustomFields(seeds);
            localStorage.setItem(
                "calquanta-barcode-custom-fields",
                JSON.stringify(seeds),
            );
        }

        const savedInventory = localStorage.getItem(
            "calquanta-barcode-inventory",
        );
        if (savedInventory) {
            try {
                setInventory(JSON.parse(savedInventory));
            } catch {
                // Fail silently
            }
        }
    }, []);
    /* eslint-enable react-hooks/set-state-in-effect */

    // Get currently encoded value
    const barcodeValue = useMemo(() => {
        if (mode === "simple") {
            return simpleText;
        }
        return product.sku;
    }, [mode, simpleText, product.sku]);

    // Validation
    const validationResult = useMemo(() => {
        if (!barcodeValue)
            return { isValid: false, error: "Barcode value cannot be empty" };

        switch (barcodeConfig.format) {
            case "EAN13":
                if (!/^\d{12,13}$/.test(barcodeValue)) {
                    return {
                        isValid: false,
                        error: "EAN-13 must be exactly 12 or 13 numeric digits",
                    };
                }
                break;
            case "EAN8":
                if (!/^\d{7,8}$/.test(barcodeValue)) {
                    return {
                        isValid: false,
                        error: "EAN-8 must be exactly 7 or 8 numeric digits",
                    };
                }
                break;
            case "UPC":
                if (!/^\d{11,12}$/.test(barcodeValue)) {
                    return {
                        isValid: false,
                        error: "UPC-A must be exactly 11 or 12 numeric digits",
                    };
                }
                break;
            case "ITF14":
                if (
                    !/^\d+$/.test(barcodeValue) ||
                    barcodeValue.length % 2 !== 0
                ) {
                    return {
                        isValid: false,
                        error: "ITF-14 must be numeric with an even number of digits",
                    };
                }
                break;
            case "CODE39":
                if (!/^[0-9A-Z\-.$/+% ]+$/.test(barcodeValue.toUpperCase())) {
                    return {
                        isValid: false,
                        error: "CODE39 supports numbers, letters (A-Z), and symbols: - . $ / + % [space]",
                    };
                }
                break;
            case "codabar":
                if (!/^[0-9\-$:/.+ABCD]+$/.test(barcodeValue.toUpperCase())) {
                    return {
                        isValid: false,
                        error: "Codabar supports numbers, characters: - $ : / . + and start/stop tags: A, B, C, D",
                    };
                }
                break;
            case "pharmacode": {
                const num = parseInt(barcodeValue, 10);
                if (isNaN(num) || num < 3 || num > 131070) {
                    return {
                        isValid: false,
                        error: "Pharmacode must be a number between 3 and 131,070",
                    };
                }
                break;
            }
            case "CODE128":
            default:
                // eslint-disable-next-line no-control-regex
                if (!/^[\x00-\x7F]*$/.test(barcodeValue)) {
                    return {
                        isValid: false,
                        error: "CODE128 supports standard ASCII characters only",
                    };
                }
                break;
        }
        return { isValid: true, error: null };
    }, [barcodeValue, barcodeConfig.format]);

    // Live Render Barcode
    /* eslint-disable react-hooks/set-state-in-effect */
    useEffect(() => {
        if (!barcodeRef.current) return;

        if (!validationResult.isValid) {
            setIsValid(false);
            setError(validationResult.error);
            return;
        }

        try {
            JsBarcode(barcodeRef.current, barcodeValue, {
                format: barcodeConfig.format,
                width: barcodeConfig.width,
                height: barcodeConfig.height,
                lineColor: barcodeConfig.lineColor,
                background: barcodeConfig.background,
                displayValue: barcodeConfig.displayValue,
                fontSize: barcodeConfig.fontSize,
                font: barcodeConfig.font,
                textPosition: barcodeConfig.textPosition,
                textAlign: barcodeConfig.textAlign,
                textMargin: barcodeConfig.textMargin,
                margin: barcodeConfig.margin,
                valid: (valid) => {
                    if (valid) {
                        setIsValid(true);
                        setError(null);
                    } else {
                        setIsValid(false);
                        setError("Invalid structure for standard format");
                    }
                },
            });
        } catch (e) {
            setIsValid(false);
            setError(
                e instanceof Error ? e.message : "Failed to render barcode",
            );
        }
    }, [barcodeValue, barcodeConfig, validationResult]);
    /* eslint-enable react-hooks/set-state-in-effect */

    // Save Custom Fields definitions
    const saveCustomFieldDefs = (updatedDefs: CustomFieldDef[]) => {
        setCustomFields(updatedDefs);
        localStorage.setItem(
            "calquanta-barcode-custom-fields",
            JSON.stringify(updatedDefs),
        );
    };

    const addCustomFieldDef = (
        label: string,
        type: "text" | "number" | "date",
    ) => {
        if (!label.trim()) return;
        const id = "cf_" + label.toLowerCase().replace(/[^a-z0-9]/g, "_");

        // Prevent duplicate IDs
        if (customFields.some((f) => f.id === id)) {
            alert("A custom field with a similar name already exists!");
            return;
        }

        const updated = [...customFields, { id, label, type }];
        saveCustomFieldDefs(updated);
    };

    const deleteCustomFieldDef = (id: string) => {
        const updated = customFields.filter((f) => f.id !== id);
        saveCustomFieldDefs(updated);

        // Also clean up any filled custom field values in product config
        setProduct((p) => {
            const nextCf = { ...p.customFields };
            delete nextCf[id];
            return { ...p, customFields: nextCf };
        });
    };

    // Save Product to Inventory
    const saveToInventory = () => {
        if (!isValid || error) {
            alert("Cannot save an invalid barcode configuration.");
            return;
        }

        setIsSaving(true);
        const newItem: InventoryItem = {
            id: Date.now().toString(),
            product:
                mode === "product"
                    ? product
                    : {
                          ...DEFAULT_PRODUCT,
                          name: simpleLabelTitle || "Barcode Label",
                          sku: barcodeValue,
                          description: "Generated in Simple Mode",
                      },
            barcode: barcodeConfig,
            createdAt: new Date().toLocaleDateString(),
        };

        const updated = [newItem, ...inventory];
        setInventory(updated);
        localStorage.setItem(
            "calquanta-barcode-inventory",
            JSON.stringify(updated),
        );

        setTimeout(() => {
            setIsSaving(false);
            setCopiedLabel("saved");
            setTimeout(() => setCopiedLabel(null), 2000);
        }, 300);
    };

    const deleteFromInventory = (id: string) => {
        const updated = inventory.filter((item) => item.id !== id);
        setInventory(updated);
        localStorage.setItem(
            "calquanta-barcode-inventory",
            JSON.stringify(updated),
        );
    };

    const loadFromInventory = (item: InventoryItem) => {
        if (item.product.description === "Generated in Simple Mode") {
            setMode("simple");
            setSimpleText(item.product.sku);
            setSimpleLabelTitle(item.product.name);
        } else {
            setMode("product");
            setProduct(item.product);
        }
        setBarcodeConfig(item.barcode);
        setActiveTab("generator");
    };

    // Helper: Convert barcode SVG to PNG Data URL
    const getBarcodeDataURL = (): Promise<string> => {
        return new Promise((resolve, reject) => {
            const svg = barcodeRef.current;
            if (!svg) {
                reject("SVG element not found");
                return;
            }
            const xml = new XMLSerializer().serializeToString(svg);
            const svg64 = btoa(unescape(encodeURIComponent(xml)));
            const b64Start = "data:image/svg+xml;base64,";
            const image64 = b64Start + svg64;

            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement("canvas");
                const bbox = svg.getBoundingClientRect();
                const width = svg.clientWidth || bbox.width || 300;
                const height = svg.clientHeight || bbox.height || 100;

                // Add devicePixelRatio scale factor for high resolution rendering
                canvas.width = width * 2;
                canvas.height = height * 2;
                const ctx = canvas.getContext("2d");
                if (ctx) {
                    ctx.scale(2, 2);
                    ctx.fillStyle = barcodeConfig.background;
                    ctx.fillRect(0, 0, width, height);
                    ctx.drawImage(img, 0, 0, width, height);
                    resolve(canvas.toDataURL("image/png"));
                } else {
                    reject("Canvas context failed");
                }
            };
            img.onerror = (e) => reject(e);
            img.src = image64;
        });
    };

    // Export Label as PNG (draws the entire label card to canvas)
    const exportLabelPng = async () => {
        try {
            const barcodeUrl = await getBarcodeDataURL();
            const canvas = document.createElement("canvas");
            canvas.width = 600;
            canvas.height = 380;
            const ctx = canvas.getContext("2d");
            if (!ctx) return;

            // Background
            ctx.fillStyle = barcodeConfig.background;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Border
            ctx.strokeStyle = "#e2e8f0"; // slate-200
            ctx.lineWidth = 4;
            ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

            // Standard details (Only if in Product Mode)
            if (mode === "product") {
                // Brand (top left)
                if (visibleFields.brand && product.brand) {
                    ctx.font = "bold 13px sans-serif";
                    ctx.fillStyle = "#64748b"; // Slate-500
                    ctx.fillText(product.brand.toUpperCase(), 30, 45);
                }

                // Category (top right)
                if (visibleFields.category && product.category) {
                    ctx.font = "bold 12px sans-serif";
                    ctx.fillStyle = "#64748b";
                    ctx.textAlign = "right";
                    ctx.fillText(product.category, 570, 45);
                    ctx.textAlign = "left"; // Reset
                }

                // Product Name
                if (visibleFields.name && product.name) {
                    ctx.font = "bold 20px sans-serif";
                    ctx.fillStyle = "#0f172a"; // Slate-900

                    // Truncate product name if too long
                    let name = product.name;
                    if (name.length > 38) name = name.substring(0, 35) + "...";
                    ctx.fillText(name, 30, 80);
                }
            } else {
                // Simple Mode Header
                if (simpleShowHeader && simpleLabelTitle.trim()) {
                    ctx.font = "bold 18px sans-serif";
                    ctx.fillStyle = "#0f172a";
                    let title = simpleLabelTitle;
                    if (title.length > 38) title = title.substring(0, 35) + "...";
                    ctx.fillText(title, 30, 50);

                    // Divider line
                    ctx.strokeStyle = "#f1f5f9";
                    ctx.lineWidth = 1.5;
                    ctx.beginPath();
                    ctx.moveTo(30, 68);
                    ctx.lineTo(570, 68);
                    ctx.stroke();
                }
            }

            // Draw Barcode Image
            const img = new Image();
            await new Promise<void>((resolve) => {
                img.onload = () => {
                    // Center the barcode image
                    const bWidth = 440;
                    const bHeight = 160;
                    const x = (canvas.width - bWidth) / 2;
                    let y = 110;
                    
                    const hasHeader = simpleShowHeader && simpleLabelTitle.trim();
                    const hasFooter = simpleShowFooter;

                    if (mode === "simple") {
                        if (!hasHeader && !hasFooter) {
                            y = (canvas.height - bHeight) / 2;
                        } else if (!hasHeader && hasFooter) {
                            y = 80;
                        } else if (hasHeader && !hasFooter) {
                            y = 140;
                        }
                    }
                    ctx.drawImage(img, x, y, bWidth, bHeight);
                    resolve();
                };
                img.src = barcodeUrl;
            });

            // Product Footer details (Price, SKU, Custom Fields)
            if (mode === "product") {
                // Price (bottom right)
                if (visibleFields.price && product.price) {
                    ctx.font = "bold 32px sans-serif";
                    ctx.fillStyle = "#4f46e5"; // Brand Indigo
                    ctx.textAlign = "right";
                    ctx.fillText(
                        `${product.currency}${product.price}`,
                        570,
                        335,
                    );
                    ctx.textAlign = "left";
                }

                // SKU (bottom left)
                ctx.font = "12px monospace";
                ctx.fillStyle = "#64748b";
                ctx.fillText(`SKU: ${product.sku}`, 30, 290);

                // Custom Fields (list bottom left)
                if (visibleFields.customFields) {
                    ctx.font = "bold 11px sans-serif";
                    ctx.fillStyle = "#334155";
                    let yOffset = 315;

                    Object.entries(product.customFields).forEach(
                        ([fieldId, value]) => {
                            if (!value) return;
                            const def = customFields.find(
                                (f) => f.id === fieldId,
                            );
                            if (!def) return;

                            if (yOffset <= 345) {
                                // Fit up to 2 custom fields in columns
                                ctx.fillText(
                                    `${def.label}: ${value}`,
                                    30,
                                    yOffset,
                                );
                                yOffset += 18;
                            }
                        },
                    );
                }
            } else {
                // Simple Mode SKU Text
                if (simpleShowFooter) {
                    ctx.font = "14px monospace";
                    ctx.fillStyle = "#4f46e5";
                    ctx.textAlign = "center";
                    ctx.fillText(barcodeValue, canvas.width / 2, 310);
                    ctx.textAlign = "left";
                }
            }

            // Trigger Download
            const link = document.createElement("a");
            link.download = `barcode-label-${barcodeValue}.png`;
            link.href = canvas.toDataURL("image/png");
            link.click();
        } catch (err) {
            console.error("PNG export error:", err);
            alert("Failed to export label image");
        }
    };

    // Export Label as SVG Vector file
    const exportLabelSvg = () => {
        const svg = barcodeRef.current;
        if (!svg) return;

        const xml = new XMLSerializer().serializeToString(svg);
        const blob = new Blob([xml], { type: "image/svg+xml;charset=utf-8" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `barcode-${barcodeValue}.svg`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // Export Label as PDF (Custom Label Size PDF)
    const exportLabelPdf = async () => {
        try {
            const barcodeUrl = await getBarcodeDataURL();

            // Create a custom label PDF (80mm x 50mm landscape)
            const doc = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: [80, 50],
            });

            // Card Borders
            doc.setDrawColor(226, 232, 240);
            doc.setLineWidth(0.5);
            doc.rect(2, 2, 76, 46);

            if (mode === "product") {
                // Brand (slate-500)
                if (visibleFields.brand && product.brand) {
                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(7);
                    doc.setTextColor(100, 116, 139);
                    doc.text(product.brand.toUpperCase(), 5, 7);
                }

                // Category
                if (visibleFields.category && product.category) {
                    doc.setFont("helvetica", "normal");
                    doc.setFontSize(6);
                    doc.setTextColor(100, 116, 139);
                    doc.text(product.category, 75, 7, { align: "right" });
                }

                // Name
                if (visibleFields.name && product.name) {
                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(9);
                    doc.setTextColor(15, 23, 42);
                    let name = product.name;
                    if (name.length > 32) name = name.substring(0, 30) + "...";
                    doc.text(name, 5, 12);
                }
            } else {
                if (simpleShowHeader && simpleLabelTitle.trim()) {
                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(10);
                    doc.setTextColor(15, 23, 42);
                    doc.text(simpleLabelTitle, 5, 9);

                    // Divider line
                    doc.setDrawColor(241, 245, 249);
                    doc.setLineWidth(0.2);
                    doc.line(5, 12, 75, 12);
                }
            }

            // Draw Barcode Image (scaled to fit)
            // PDF size: width 80, height 50. Barcode: 70mm width, 22mm height
            let barcodeY = 16;
            if (mode === "simple") {
                const hasHeader = simpleShowHeader && simpleLabelTitle.trim();
                const hasFooter = simpleShowFooter;
                if (!hasHeader && !hasFooter) {
                    barcodeY = (50 - 20) / 2; // 15
                } else if (!hasHeader && hasFooter) {
                    barcodeY = 11;
                } else if (hasHeader && !hasFooter) {
                    barcodeY = 20;
                }
            }
            doc.addImage(barcodeUrl, "PNG", 5, barcodeY, 70, 20);

            // Footer Details
            if (mode === "product") {
                // Price
                if (visibleFields.price && product.price) {
                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(12);
                    doc.setTextColor(79, 70, 229); // Indigo 600
                    doc.text(`${product.currency}${product.price}`, 75, 43, {
                        align: "right",
                    });
                }

                // SKU
                doc.setFont("courier", "normal");
                doc.setFontSize(6.5);
                doc.setTextColor(100, 116, 139);
                doc.text(`SKU: ${product.sku}`, 5, 39);

                // Custom Fields
                if (visibleFields.customFields) {
                    doc.setFont("helvetica", "bold");
                    doc.setFontSize(5.5);
                    doc.setTextColor(51, 65, 85);
                    let yOffset = 42;
                    Object.entries(product.customFields).forEach(
                        ([fieldId, val]) => {
                            if (!val) return;
                            const def = customFields.find(
                                (f) => f.id === fieldId,
                            );
                            if (!def) return;

                            if (yOffset <= 45) {
                                doc.text(`${def.label}: ${val}`, 5, yOffset);
                                yOffset += 3;
                            }
                        },
                    );
                }
            } else {
                // Simple Mode text
                if (simpleShowFooter) {
                    doc.setFont("courier", "normal");
                    doc.setFontSize(8);
                    doc.setTextColor(79, 70, 229);
                    doc.text(barcodeValue, 40, 42, { align: "center" });
                }
            }

            // Save Doc
            doc.save(`barcode-label-${barcodeValue}.pdf`);
        } catch (err) {
            console.error("PDF export error:", err);
            alert("Failed to export PDF file");
        }
    };

    // Print Barcode Label (Direct Browser Print Dialog)
    const printLabel = () => {
        window.print();
    };

    const copyToClipboard = (text: string, type: string) => {
        navigator.clipboard.writeText(text);
        setCopiedLabel(type);
        setTimeout(() => setCopiedLabel(null), 2000);
    };

    // Filter Inventory
    const filteredInventory = useMemo(() => {
        return inventory.filter((item) => {
            const query = searchTerm.toLowerCase();
            return (
                item.product.name.toLowerCase().includes(query) ||
                item.product.sku.toLowerCase().includes(query) ||
                item.product.brand.toLowerCase().includes(query) ||
                item.product.category.toLowerCase().includes(query)
            );
        });
    }, [inventory, searchTerm]);

    return (
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 print:px-0 print:py-0">
            {/* Header section (hidden on print) */}
            <header className="mb-8 text-center md:text-left print:hidden">
                <Link
                    href="/tools"
                    className="inline-flex items-center text-sm text-slate-500 hover:text-[#4f46e5] dark:hover:text-indigo-400 mb-4 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-1" /> Back to Tools
                </Link>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <h1 className="text-3xl md:text-4xl font-extrabold text-[#0d141b] dark:text-white mb-2 tracking-tight flex items-center gap-3 justify-center md:justify-start">
                            <Barcode className="w-8 h-8 text-[#4f46e5]" />
                            Free Code 128 Barcode &amp; Label Generator
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 max-w-2xl font-medium">
                            Create customizable barcodes for your inventory,
                            products, and retail labels. Persist custom fields
                            and inventory items in local storage.
                        </p>
                    </div>

                    {/* Mode Selector */}
                    <div className="flex flex-col items-center md:items-end gap-1.5">
                        <div className="flex bg-slate-100 dark:bg-slate-800 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700">
                            <button
                                onClick={() => {
                                    setMode("simple");
                                    setError(null);
                                }}
                                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                                    mode === "simple"
                                        ? "bg-white dark:bg-slate-700 text-[#4f46e5] dark:text-white shadow-sm"
                                        : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-350"
                                }`}
                            >
                                Simple Value Mode
                            </button>
                            <button
                                onClick={() => {
                                    setMode("product");
                                    setError(null);
                                }}
                                className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
                                    mode === "product"
                                        ? "bg-white dark:bg-slate-700 text-[#4f46e5] dark:text-white shadow-sm"
                                        : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-350"
                                }`}
                            >
                                Product Tag Mode
                            </button>
                        </div>
                        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold italic text-center md:text-right">
                            {mode === "simple"
                                ? "Generates a clean label with only the barcode and a custom title"
                                : "Generates a retail/inventory tag with pricing, brand, and custom fields"}
                        </span>
                    </div>
                </div>
            </header>

            {/* TAB Navigation (hidden on print) */}
            <div className="flex border-b border-slate-200 dark:border-slate-800 mb-8 print:hidden">
                <button
                    onClick={() => setActiveTab("generator")}
                    className={`pb-4 px-4 font-bold text-sm border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === "generator"
                            ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
                            : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                    }`}
                >
                    <Sliders className="w-4 h-4" /> Generator
                </button>
                <button
                    onClick={() => setActiveTab("inventory")}
                    className={`pb-4 px-4 font-bold text-sm border-b-2 transition-all flex items-center gap-2 relative ${
                        activeTab === "inventory"
                            ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
                            : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                    }`}
                >
                    <Save className="w-4 h-4" /> My Inventory
                    {inventory.length > 0 && (
                        <span className="bg-[#4f46e5] text-white text-[10px] px-1.5 py-0.5 rounded-full ml-1">
                            {inventory.length}
                        </span>
                    )}
                </button>
                <button
                    onClick={() => setActiveTab("custom_fields")}
                    className={`pb-4 px-4 font-bold text-sm border-b-2 transition-all flex items-center gap-2 ${
                        activeTab === "custom_fields"
                            ? "border-[#4f46e5] text-[#4f46e5] dark:text-indigo-400"
                            : "border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                    }`}
                >
                    <Plus className="w-4 h-4" /> Custom Fields
                </button>
            </div>

            {/* Main Application Container */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 print:block">
                {/* LEFT SIDE PANEL (Forms and Configuration) - hidden on print */}
                <div className="lg:col-span-7 space-y-6 print:hidden">
                    {/* TAB: GENERATOR */}
                    {activeTab === "generator" && (
                        <div className="space-y-6">
                            {/* Panel 1: Barcode Core Symbology & Values */}
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
                                    <Barcode className="w-5 h-5 text-[#4f46e5]" />
                                    Barcode Details
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                            Barcode Symbology
                                        </label>
                                        <select
                                            value={barcodeConfig.format}
                                            onChange={(e) =>
                                                setBarcodeConfig((prev) => ({
                                                    ...prev,
                                                    format: e.target
                                                        .value as BarcodeConfig["format"],
                                                }))
                                            }
                                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand cursor-pointer"
                                        >
                                            <option value="CODE128">
                                                CODE128 (Alphanumeric)
                                            </option>
                                            <option value="EAN13">
                                                EAN-13 (12-13 Digits)
                                            </option>
                                            <option value="EAN8">
                                                EAN-8 (7-8 Digits)
                                            </option>
                                            <option value="UPC">
                                                UPC-A (11-12 Digits)
                                            </option>
                                            <option value="CODE39">
                                                CODE39 (Uppercase + Sym)
                                            </option>
                                            <option value="ITF14">
                                                ITF-14 (Even Numeric)
                                            </option>
                                            <option value="pharmacode">
                                                Pharmacode (Numeric)
                                            </option>
                                            <option value="codabar">
                                                Codabar (Numeric+ABCD)
                                            </option>
                                        </select>
                                    </div>

                                    {mode === "simple" ? (
                                        <>
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Barcode Value
                                                </label>
                                                <input
                                                    type="text"
                                                    value={simpleText}
                                                    onChange={(e) =>
                                                        setSimpleText(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Enter barcode string..."
                                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                                />
                                            </div>
                                            <div className="space-y-2 md:col-span-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Label Title / Header (Printed on Label)
                                                </label>
                                                <input
                                                    type="text"
                                                    value={simpleLabelTitle}
                                                    onChange={(e) =>
                                                        setSimpleLabelTitle(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="e.g. Asset Tag, Price Tag, Custom Label (leave blank to hide)..."
                                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                                />
                                            </div>
                                            <div className="flex flex-col sm:flex-row gap-4 md:col-span-2 pt-1">
                                                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-355 cursor-pointer select-none">
                                                    <input
                                                        type="checkbox"
                                                        checked={simpleShowHeader}
                                                        onChange={(e) =>
                                                            setSimpleShowHeader(
                                                                e.target.checked,
                                                            )
                                                        }
                                                        className="w-4 h-4 rounded text-[#4f46e5] accent-[#4f46e5] cursor-pointer"
                                                    />
                                                    Show Title on Label
                                                </label>
                                                <label className="flex items-center gap-2 text-xs font-bold text-slate-700 dark:text-slate-355 cursor-pointer select-none">
                                                    <input
                                                        type="checkbox"
                                                        checked={simpleShowFooter}
                                                        onChange={(e) =>
                                                            setSimpleShowFooter(
                                                                e.target.checked,
                                                            )
                                                        }
                                                        className="w-4 h-4 rounded text-[#4f46e5] accent-[#4f46e5] cursor-pointer"
                                                    />
                                                    Show Value Text below Barcode
                                                </label>
                                            </div>
                                        </>
                                    ) : (
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                SKU / Barcode Value
                                            </label>
                                            <input
                                                type="text"
                                                value={product.sku}
                                                onChange={(e) =>
                                                    setProduct((p) => ({
                                                        ...p,
                                                        sku: e.target.value,
                                                    }))
                                                }
                                                placeholder="Enter product SKU..."
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                            />
                                        </div>
                                    )}
                                </div>

                                {error && (
                                    <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 p-3.5 rounded-xl text-xs text-red-600 dark:text-red-400 font-bold flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse inline-block shrink-0" />
                                        {error}
                                    </div>
                                )}
                            </div>

                            {/* Panel 2: Product Fields (Only shown in Product Mode) */}
                            {mode === "product" && (
                                <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
                                    <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
                                        <Sparkles className="w-5 h-5 text-[#4f46e5]" />
                                        Product Information
                                    </h2>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                Product Name
                                            </label>
                                            <input
                                                type="text"
                                                value={product.name}
                                                onChange={(e) =>
                                                    setProduct((p) => ({
                                                        ...p,
                                                        name: e.target.value,
                                                    }))
                                                }
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                            />
                                        </div>

                                        <div className="grid grid-cols-3 gap-2">
                                            <div className="col-span-1 space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Cur
                                                </label>
                                                <input
                                                    type="text"
                                                    value={product.currency}
                                                    onChange={(e) =>
                                                        setProduct((p) => ({
                                                            ...p,
                                                            currency:
                                                                e.target.value,
                                                        }))
                                                    }
                                                    className="w-full px-3 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold text-center focus:ring-2 focus:ring-brand"
                                                />
                                            </div>
                                            <div className="col-span-2 space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Price
                                                </label>
                                                <input
                                                    type="text"
                                                    value={product.price}
                                                    onChange={(e) =>
                                                        setProduct((p) => ({
                                                            ...p,
                                                            price: e.target
                                                                .value,
                                                        }))
                                                    }
                                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                                />
                                            </div>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                Brand
                                            </label>
                                            <input
                                                type="text"
                                                value={product.brand}
                                                onChange={(e) =>
                                                    setProduct((p) => ({
                                                        ...p,
                                                        brand: e.target.value,
                                                    }))
                                                }
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                Category
                                            </label>
                                            <input
                                                type="text"
                                                value={product.category}
                                                onChange={(e) =>
                                                    setProduct((p) => ({
                                                        ...p,
                                                        category:
                                                            e.target.value,
                                                    }))
                                                }
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                Stock Quantity
                                            </label>
                                            <input
                                                type="text"
                                                value={product.stock}
                                                onChange={(e) =>
                                                    setProduct((p) => ({
                                                        ...p,
                                                        stock: e.target.value,
                                                    }))
                                                }
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                Short Description
                                            </label>
                                            <input
                                                type="text"
                                                value={product.description}
                                                onChange={(e) =>
                                                    setProduct((p) => ({
                                                        ...p,
                                                        description:
                                                            e.target.value,
                                                    }))
                                                }
                                                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                            />
                                        </div>
                                    </div>

                                    {/* Custom Fields Sub-form */}
                                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                                        <div className="flex justify-between items-center">
                                            <h3 className="text-xs font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                Custom Fields
                                            </h3>
                                            {!isAddingFieldInline && (
                                                <button
                                                    type="button"
                                                    onClick={() => setIsAddingFieldInline(true)}
                                                    className="text-xs font-bold text-[#4f46e5] hover:text-[#4338ca] dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-1 hover:underline cursor-pointer"
                                                >
                                                    <Plus className="w-3.5 h-3.5" /> Add Field
                                                </button>
                                            )}
                                        </div>

                                        {isAddingFieldInline && (
                                            <div className="bg-slate-50 dark:bg-slate-850 p-4 rounded-xl border border-slate-200/50 dark:border-slate-700/50 space-y-3">
                                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                                    New Custom Field Definition
                                                </p>
                                                <div className="flex flex-col sm:flex-row gap-2">
                                                    <input
                                                        type="text"
                                                        value={inlineLabel}
                                                        onChange={(e) => setInlineLabel(e.target.value)}
                                                        placeholder="Label (e.g. Weight)"
                                                        className="flex-1 px-3 py-2 bg-white dark:bg-slate-800 border-none rounded-lg text-xs text-slate-900 dark:text-white outline-none font-bold focus:ring-1 focus:ring-brand"
                                                    />
                                                    <select
                                                        value={inlineType}
                                                        onChange={(e) => setInlineType(e.target.value as CustomFieldDef["type"])}
                                                        className="px-3 py-2 bg-white dark:bg-slate-800 border-none rounded-lg text-xs text-slate-900 dark:text-white outline-none font-bold focus:ring-1 focus:ring-brand"
                                                    >
                                                        <option value="text">Text</option>
                                                        <option value="number">Number</option>
                                                        <option value="date">Date</option>
                                                    </select>
                                                    <div className="flex gap-2">
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                if (!inlineLabel.trim()) return;
                                                                addCustomFieldDef(inlineLabel, inlineType);
                                                                setInlineLabel("");
                                                                setIsAddingFieldInline(false);
                                                            }}
                                                            className="bg-[#4f46e5] text-white text-[11px] font-bold px-3 py-2 rounded-lg hover:bg-[#4338ca]"
                                                        >
                                                            Add
                                                        </button>
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                setInlineLabel("");
                                                                setIsAddingFieldInline(false);
                                                            }}
                                                            className="bg-slate-200 dark:bg-slate-700 text-slate-750 dark:text-slate-300 text-[11px] font-bold px-3 py-2 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                        {customFields.length > 0 ? (
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                {customFields.map((field) => (
                                                    <div key={field.id} className="space-y-2">
                                                        <div className="flex justify-between items-center">
                                                            <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400">
                                                                {field.label}
                                                            </label>
                                                            <button
                                                                type="button"
                                                                onClick={() => {
                                                                    if (confirm(`Are you sure you want to delete the custom field "${field.label}"?`)) {
                                                                        deleteCustomFieldDef(field.id);
                                                                    }
                                                                }}
                                                                className="text-slate-400 hover:text-red-500 p-0.5 rounded transition-all cursor-pointer"
                                                                title="Delete field"
                                                            >
                                                                <Trash2 className="w-3.5 h-3.5" />
                                                            </button>
                                                        </div>
                                                        <input
                                                            type={field.type}
                                                            value={product.customFields[field.id] || ""}
                                                            onChange={(e) =>
                                                                setProduct((p) => {
                                                                    const updatedCfs = {
                                                                        ...p.customFields,
                                                                        [field.id]: e.target.value,
                                                                    };
                                                                    return {
                                                                        ...p,
                                                                        customFields: updatedCfs,
                                                                    };
                                                                })
                                                            }
                                                            className="w-full px-4 py-2.5 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-slate-900 dark:text-white outline-none font-medium focus:ring-2 focus:ring-brand"
                                                        />
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="text-xs text-slate-400 italic">
                                                No custom fields added yet. Click &quot;Add Field&quot; to create one.
                                            </p>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* Panel 3: Stylings Customization */}
                            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-5">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-2">
                                    <Sliders className="w-5 h-5 text-[#4f46e5]" />
                                    Design & Styling
                                </h2>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                                            Barcode Color (
                                            {barcodeConfig.lineColor})
                                        </label>
                                        <div className="flex gap-2 items-center">
                                            <input
                                                type="color"
                                                value={barcodeConfig.lineColor}
                                                onChange={(e) =>
                                                    setBarcodeConfig((p) => ({
                                                        ...p,
                                                        lineColor:
                                                            e.target.value,
                                                    }))
                                                }
                                                className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 bg-transparent"
                                            />
                                            <input
                                                type="text"
                                                value={barcodeConfig.lineColor}
                                                onChange={(e) =>
                                                    setBarcodeConfig((p) => ({
                                                        ...p,
                                                        lineColor:
                                                            e.target.value,
                                                    }))
                                                }
                                                className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs text-slate-900 dark:text-white font-bold"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest block">
                                            Background Color (
                                            {barcodeConfig.background})
                                        </label>
                                        <div className="flex gap-2 items-center">
                                            <input
                                                type="color"
                                                value={barcodeConfig.background}
                                                onChange={(e) =>
                                                    setBarcodeConfig((p) => ({
                                                        ...p,
                                                        background:
                                                            e.target.value,
                                                    }))
                                                }
                                                className="w-10 h-10 border-0 rounded-xl cursor-pointer p-0 bg-transparent"
                                            />
                                            <input
                                                type="text"
                                                value={barcodeConfig.background}
                                                onChange={(e) =>
                                                    setBarcodeConfig((p) => ({
                                                        ...p,
                                                        background:
                                                            e.target.value,
                                                    }))
                                                }
                                                className="flex-1 px-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs text-slate-900 dark:text-white font-bold"
                                            />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex justify-between">
                                            <span>
                                                Bar Width Multiplier (
                                                {barcodeConfig.width}px)
                                            </span>
                                        </label>
                                        <input
                                            type="range"
                                            min="1"
                                            max="4"
                                            step="1"
                                            value={barcodeConfig.width}
                                            onChange={(e) =>
                                                setBarcodeConfig((p) => ({
                                                    ...p,
                                                    width: parseInt(
                                                        e.target.value,
                                                        10,
                                                    ),
                                                }))
                                            }
                                            className="w-full accent-[#4f46e5] cursor-pointer"
                                        />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest flex justify-between">
                                            <span>
                                                Barcode Height (
                                                {barcodeConfig.height}px)
                                            </span>
                                        </label>
                                        <input
                                            type="range"
                                            min="30"
                                            max="150"
                                            step="5"
                                            value={barcodeConfig.height}
                                            onChange={(e) =>
                                                setBarcodeConfig((p) => ({
                                                    ...p,
                                                    height: parseInt(
                                                        e.target.value,
                                                        10,
                                                    ),
                                                }))
                                            }
                                            className="w-full accent-[#4f46e5] cursor-pointer"
                                        />
                                    </div>
                                </div>

                                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                            Display Encoded Text below Barcode
                                        </span>
                                        <input
                                            type="checkbox"
                                            checked={barcodeConfig.displayValue}
                                            onChange={(e) =>
                                                setBarcodeConfig((p) => ({
                                                    ...p,
                                                    displayValue:
                                                        e.target.checked,
                                                }))
                                            }
                                            className="w-4 h-4 rounded text-[#4f46e5] accent-[#4f46e5] cursor-pointer"
                                        />
                                    </div>

                                    {barcodeConfig.displayValue && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Font Family
                                                </label>
                                                <select
                                                    value={barcodeConfig.font}
                                                    onChange={(e) =>
                                                        setBarcodeConfig(
                                                            (p) => ({
                                                                ...p,
                                                                font: e.target
                                                                    .value as BarcodeConfig["font"],
                                                            }),
                                                        )
                                                    }
                                                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-xs text-slate-900 dark:text-white font-bold outline-none"
                                                >
                                                    <option value="monospace">
                                                        Monospace
                                                    </option>
                                                    <option value="sans-serif">
                                                        Sans-serif
                                                    </option>
                                                    <option value="serif">
                                                        Serif
                                                    </option>
                                                </select>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Font Size (
                                                    {barcodeConfig.fontSize}px)
                                                </label>
                                                <input
                                                    type="range"
                                                    min="10"
                                                    max="26"
                                                    value={
                                                        barcodeConfig.fontSize
                                                    }
                                                    onChange={(e) =>
                                                        setBarcodeConfig(
                                                            (p) => ({
                                                                ...p,
                                                                fontSize:
                                                                    parseInt(
                                                                        e.target
                                                                            .value,
                                                                        10,
                                                                    ),
                                                            }),
                                                        )
                                                    }
                                                    className="w-full accent-[#4f46e5]"
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
                                                    Text Margin
                                                </label>
                                                <input
                                                    type="range"
                                                    min="0"
                                                    max="20"
                                                    value={
                                                        barcodeConfig.textMargin
                                                    }
                                                    onChange={(e) =>
                                                        setBarcodeConfig(
                                                            (p) => ({
                                                                ...p,
                                                                textMargin:
                                                                    parseInt(
                                                                        e.target
                                                                            .value,
                                                                        10,
                                                                    ),
                                                            }),
                                                        )
                                                    }
                                                    className="w-full accent-[#4f46e5]"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* TAB: MY INVENTORY */}
                    {activeTab === "inventory" && (
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                    <Save className="w-5 h-5 text-[#4f46e5]" />
                                    Saved Products Inventory
                                </h2>

                                <div className="relative flex-1 max-w-sm">
                                    <Search className="absolute left-3.5 top-3 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        value={searchTerm}
                                        onChange={(e) =>
                                            setSearchTerm(e.target.value)
                                        }
                                        placeholder="Search by SKU, name, brand..."
                                        className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-800 border-none rounded-xl text-sm text-slate-900 dark:text-white outline-none"
                                    />
                                </div>
                            </div>

                            {filteredInventory.length === 0 ? (
                                <div className="text-center py-16 border-2 border-dashed border-slate-100 dark:border-slate-850 rounded-2xl">
                                    <Barcode className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto mb-4" />
                                    <h3 className="font-bold text-slate-650 dark:text-slate-400 mb-1">
                                        No inventory records found
                                    </h3>
                                    <p className="text-xs text-slate-400 max-w-xs mx-auto">
                                        {searchTerm
                                            ? "Try broadening your search term."
                                            : "Generate a barcode and click 'Save to Inventory' to display it here."}
                                    </p>
                                </div>
                            ) : (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left text-sm border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-450 dark:text-slate-500 uppercase tracking-widest text-[10px] font-black">
                                                <th className="py-3 px-4">
                                                    Item Details
                                                </th>
                                                <th className="py-3 px-4">
                                                    SKU / Value
                                                </th>
                                                <th className="py-3 px-4">
                                                    Category
                                                </th>
                                                <th className="py-3 px-4">
                                                    Price
                                                </th>
                                                <th className="py-3 px-4 text-right">
                                                    Actions
                                                </th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50 dark:divide-slate-850">
                                            {filteredInventory.map((item) => (
                                                <tr
                                                    key={item.id}
                                                    className="hover:bg-slate-50/50 dark:hover:bg-slate-850/20 transition-all"
                                                >
                                                    <td className="py-3 px-4">
                                                        <div className="font-bold text-slate-900 dark:text-white">
                                                            {item.product.name}
                                                        </div>
                                                        <div className="text-xs text-slate-400">
                                                            {item.product
                                                                .brand ||
                                                                "Simple Mode"}{" "}
                                                            · {item.createdAt}
                                                        </div>
                                                    </td>
                                                    <td className="py-3 px-4">
                                                        <span className="font-mono bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs px-2 py-1 rounded">
                                                            {item.product.sku}
                                                        </span>
                                                    </td>
                                                    <td className="py-3 px-4 text-xs font-bold text-slate-500">
                                                        {item.product
                                                            .category ||
                                                            "General"}
                                                    </td>
                                                    <td className="py-3 px-4 font-black text-slate-700 dark:text-slate-300">
                                                        {item.product.price
                                                            ? `${item.product.currency}${item.product.price}`
                                                            : "—"}
                                                    </td>
                                                    <td className="py-3 px-4 text-right space-x-1 whitespace-nowrap">
                                                        <button
                                                            onClick={() =>
                                                                loadFromInventory(
                                                                    item,
                                                                )
                                                            }
                                                            className="text-xs font-bold text-[#4f46e5] dark:text-indigo-400 hover:bg-brand/5 px-2.5 py-1.5 rounded-lg"
                                                        >
                                                            Load
                                                        </button>
                                                        <button
                                                            onClick={() =>
                                                                deleteFromInventory(
                                                                    item.id,
                                                                )
                                                            }
                                                            className="text-xs font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 p-1.5 rounded-lg inline-flex items-center"
                                                        >
                                                            <Trash2 className="w-3.5 h-3.5" />
                                                        </button>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            )}
                        </div>
                    )}

                    {/* TAB: CUSTOM FIELDS REGISTRY */}
                    {activeTab === "custom_fields" && (
                        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                                <Plus className="w-5 h-5 text-[#4f46e5]" />
                                Manage Custom Product Fields
                            </h2>
                            <p className="text-xs text-slate-400 leading-normal">
                                Create custom fields suited for your specific
                                industry. E.g., &quot;Expiry Date&quot;,
                                &quot;Supplier ID&quot;, &quot;Weight
                                (kg)&quot;. These schema definitions are stored
                                in your browser&apos;s `localStorage` and will
                                persist across sessions until you delete them.
                            </p>

                            <div className="bg-slate-50 dark:bg-slate-850 p-4.5 rounded-xl border border-slate-200/50 dark:border-slate-700/50 space-y-4">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                                    Add New Custom Field
                                </h3>
                                <form
                                    onSubmit={(e) => {
                                        e.preventDefault();
                                        const form = e.currentTarget;
                                        const label = (
                                            form.elements.namedItem(
                                                "fieldLabel",
                                            ) as HTMLInputElement
                                        ).value;
                                        const type = (
                                            form.elements.namedItem(
                                                "fieldType",
                                            ) as HTMLSelectElement
                                        ).value as CustomFieldDef["type"];
                                        addCustomFieldDef(label, type);
                                        form.reset();
                                    }}
                                    className="flex flex-col sm:flex-row gap-3"
                                >
                                    <input
                                        type="text"
                                        name="fieldLabel"
                                        required
                                        placeholder="e.g. Warehouse Aisle"
                                        className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-800 border-none rounded-xl text-sm text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                    />
                                    <select
                                        name="fieldType"
                                        className="px-4 py-2.5 bg-white dark:bg-slate-800 border-none rounded-xl text-sm text-slate-900 dark:text-white outline-none font-bold focus:ring-2 focus:ring-brand"
                                    >
                                        <option value="text">Text Field</option>
                                        <option value="number">
                                            Number Field
                                        </option>
                                        <option value="date">Date Field</option>
                                    </select>
                                    <button
                                        type="submit"
                                        className="bg-[#4f46e5] hover:bg-[#4338ca] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-all shadow-sm flex items-center justify-center gap-1"
                                    >
                                        <Plus className="w-4 h-4" /> Add Field
                                    </button>
                                </form>
                            </div>

                            <div className="space-y-3">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">
                                    Active Custom Fields
                                </h3>
                                {customFields.length === 0 ? (
                                    <div className="text-center text-xs text-slate-400 py-6">
                                        No custom fields defined yet.
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {customFields.map((field) => (
                                            <div
                                                key={field.id}
                                                className="bg-white dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-850 flex items-center justify-between shadow-sm"
                                            >
                                                <div>
                                                    <p className="font-bold text-slate-900 dark:text-white text-sm">
                                                        {field.label}
                                                    </p>
                                                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 font-mono px-1.5 py-0.5 rounded capitalize">
                                                        {field.type}
                                                    </span>
                                                </div>
                                                <button
                                                    onClick={() =>
                                                        deleteCustomFieldDef(
                                                            field.id,
                                                        )
                                                    }
                                                    className="p-2 text-slate-400 hover:text-red-500 rounded-lg transition-colors hover:bg-red-50 dark:hover:bg-red-950/20"
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* RIGHT SIDE PANEL: LIVE LABEL PREVIEW & DOWNLOADS */}
                <div className="lg:col-span-5 space-y-6 print:col-span-12">
                    {/* Live Label Container */}
                    <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 space-y-5 print:shadow-none print:border-none print:p-0">
                        <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3 print:hidden">
                            <h2 className="text-md font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
                                <Printer className="w-5 h-5 text-[#4f46e5]" />
                                Label Preview
                            </h2>

                            {/* Label Layout Toggles */}
                            {mode === "product" && (
                                <div className="relative group">
                                    <button className="text-xs font-bold text-[#4f46e5] dark:text-indigo-400 hover:underline inline-flex items-center gap-1">
                                        Configure Layout
                                    </button>

                                    {/* Tooltip config panel */}
                                    <div className="absolute right-0 top-6 hidden group-hover:block bg-white dark:bg-slate-900 p-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl z-20 w-52 space-y-2">
                                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-b pb-1.5 mb-2">
                                            Visible Fields
                                        </p>
                                        {Object.keys(visibleFields).map(
                                            (fieldKey) => {
                                                const field =
                                                    fieldKey as keyof typeof visibleFields;
                                                return (
                                                    <label
                                                        key={field}
                                                        className="flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer hover:text-slate-950"
                                                    >
                                                        <input
                                                            type="checkbox"
                                                            checked={
                                                                visibleFields[
                                                                    field
                                                                ]
                                                            }
                                                            onChange={(e) =>
                                                                setVisibleFields(
                                                                    (p) => ({
                                                                        ...p,
                                                                        [field]:
                                                                            e
                                                                                .target
                                                                                .checked,
                                                                    }),
                                                                )
                                                            }
                                                            className="w-3.5 h-3.5 text-[#4f46e5]"
                                                        />
                                                        <span className="capitalize">
                                                            {field.replace(
                                                                /([A-Z])/g,
                                                                " $1",
                                                            )}
                                                        </span>
                                                    </label>
                                                );
                                            },
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* RENDERABLE PRINT SECTION */}
                        <div className="flex justify-center print:block print:w-full">
                            <div
                                ref={labelPreviewRef}
                                id="print-label-card"
                                style={{
                                    backgroundColor: barcodeConfig.background,
                                }}
                                className="w-full max-w-95 p-5 border-2 border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm space-y-5 print:border-none print:shadow-none print:p-4 print:max-w-none print:w-[80mm] print:h-[50mm] print:m-0 print:rounded-none"
                            >
                                {/* Brand & Category Header */}
                                {mode === "product" && (
                                    <div className="flex justify-between items-start text-slate-400 dark:text-slate-500 print:text-slate-600">
                                        {visibleFields.brand &&
                                            product.brand && (
                                                <span className="text-[10px] font-black uppercase tracking-widest print:text-[8px]">
                                                    {product.brand}
                                                </span>
                                            )}
                                        {visibleFields.category &&
                                            product.category && (
                                                <span className="text-[10px] font-bold print:text-[8px]">
                                                    {product.category}
                                                </span>
                                            )}
                                    </div>
                                )}

                                {/* Product Name */}
                                {mode === "product" &&
                                    visibleFields.name &&
                                    product.name && (
                                        <h3 className="font-extrabold text-slate-900 dark:text-white text-md line-clamp-2 leading-tight print:text-slate-900 print:text-[10px] print:font-black">
                                            {product.name}
                                        </h3>
                                    )}

                                {/* Simple Mode Title */}
                                {mode === "simple" && simpleShowHeader && simpleLabelTitle.trim() && (
                                    <h3 className="font-extrabold text-slate-900 dark:text-white text-sm border-b border-slate-100 dark:border-slate-800/80 pb-2 print:text-slate-900 print:text-[10px] truncate">
                                        {simpleLabelTitle}
                                    </h3>
                                )}

                                {/* Barcode SVG Rendering Area */}
                                <div className="flex flex-col items-center justify-center py-2 bg-white rounded-lg p-3 border border-slate-50 dark:border-slate-950 print:bg-white print:border-none print:p-0 print:py-1">
                                    <svg
                                        ref={barcodeRef}
                                        className={`max-w-full h-auto ${!isValid ? "hidden" : ""}`}
                                    />
                                    {!isValid && (
                                        <div className="text-center py-6 text-red-500 font-bold text-xs flex flex-col items-center gap-2">
                                            <Barcode className="w-8 h-8 text-red-300 dark:text-red-950" />
                                            <span>Invalid Input Format</span>
                                        </div>
                                    )}
                                </div>

                                {/* Product Footer */}
                                {mode === "product" ? (
                                    <div className="flex justify-between items-end border-t border-slate-100 dark:border-slate-800/80 pt-4 print:border-slate-400 print:pt-1">
                                        <div className="space-y-1 text-left print:space-y-0.5">
                                            <p
                                                onClick={() =>
                                                    copyToClipboard(
                                                        product.sku,
                                                        "sku",
                                                    )
                                                }
                                                className="text-[9px] font-mono text-slate-400 dark:text-slate-500 print:text-[7px] cursor-pointer hover:text-indigo-650 dark:hover:text-indigo-400 flex items-center gap-1 transition-colors print:hidden"
                                                title="Click to copy SKU"
                                            >
                                                SKU: {product.sku || "—"}
                                                {copiedLabel === "sku" ? (
                                                    <Check className="w-2.5 h-2.5 text-green-500" />
                                                ) : (
                                                    <Copy className="w-2.5 h-2.5 opacity-50" />
                                                )}
                                            </p>
                                            <p className="hidden print:block text-[7px] font-mono text-slate-650">
                                                SKU: {product.sku || "—"}
                                            </p>
                                            {visibleFields.customFields &&
                                                Object.entries(
                                                    product.customFields,
                                                ).map(([id, val]) => {
                                                    if (!val) return null;
                                                    const def =
                                                        customFields.find(
                                                            (f) => f.id === id,
                                                        );
                                                    if (!def) return null;
                                                    return (
                                                        <p
                                                            key={id}
                                                            className="text-[9px] text-slate-650 dark:text-slate-450 print:text-[6.5px] print:font-bold"
                                                        >
                                                            {def.label}:{" "}
                                                            <span className="font-semibold">
                                                                {val}
                                                            </span>
                                                        </p>
                                                    );
                                                })}
                                        </div>

                                        {visibleFields.price &&
                                            product.price && (
                                                <div className="text-right">
                                                    {visibleFields.stock &&
                                                        product.stock && (
                                                            <span className="text-[9px] text-slate-450 font-bold block print:text-[6.5px]">
                                                                Qty:{" "}
                                                                {product.stock}
                                                            </span>
                                                        )}
                                                    <span className="text-xl font-black text-[#4f46e5] dark:text-indigo-400 print:text-slate-900 print:text-xs">
                                                        {product.currency}
                                                        {product.price}
                                                    </span>
                                                </div>
                                            )}
                                    </div>
                                ) : simpleShowFooter ? (
                                    <>
                                        <div className="text-center pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-center gap-1.5 print:hidden">
                                            <span
                                                onClick={() =>
                                                    copyToClipboard(
                                                        barcodeValue,
                                                        "value",
                                                    )
                                                }
                                                className="text-xs font-mono text-[#4f46e5] dark:text-indigo-400 cursor-pointer hover:underline inline-flex items-center gap-1"
                                                title="Click to copy value"
                                            >
                                                {barcodeValue}
                                                {copiedLabel === "value" ? (
                                                    <Check className="w-3.5 h-3.5 text-green-500" />
                                                ) : (
                                                    <Copy className="w-3.5 h-3.5 opacity-50" />
                                                )}
                                            </span>
                                        </div>
                                        <div className="hidden print:block text-center pt-2 border-t border-slate-100">
                                            <span className="text-[8px] font-mono text-slate-900">
                                                {barcodeValue}
                                            </span>
                                        </div>
                                    </>
                                ) : null}
                            </div>
                        </div>

                        {/* Export Buttons (hidden on print) */}
                        <div className="space-y-2.5 print:hidden">
                            <div className="grid grid-cols-2 gap-2.5">
                                <button
                                    onClick={exportLabelPng}
                                    disabled={!isValid}
                                    className="flex items-center justify-center gap-1.5 py-3 px-4 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Download className="w-3.5 h-3.5" /> PNG
                                    Image
                                </button>
                                <button
                                    onClick={exportLabelSvg}
                                    disabled={!isValid}
                                    className="flex items-center justify-center gap-1.5 py-3 px-4 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Download className="w-3.5 h-3.5" /> SVG
                                    Vector
                                </button>
                            </div>

                            <button
                                onClick={exportLabelPdf}
                                disabled={!isValid}
                                className="w-full flex items-center justify-center gap-2 py-3 px-4 text-xs font-bold bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl transition-all disabled:opacity-50"
                            >
                                <Download className="w-4 h-4" /> Export Label
                                PDF (80x50mm)
                            </button>

                            <button
                                onClick={printLabel}
                                disabled={!isValid}
                                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold bg-[#4f46e5] hover:bg-[#4338ca] text-white rounded-xl transition-all shadow-md shadow-brand/10 disabled:opacity-50"
                            >
                                <Printer className="w-4 h-4" /> Print Current
                                Label
                            </button>

                            <button
                                onClick={saveToInventory}
                                disabled={!isValid || isSaving}
                                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 text-sm font-bold bg-green-600 hover:bg-green-700 text-white rounded-xl transition-all shadow-md shadow-green-500/10 disabled:opacity-50"
                            >
                                {copiedLabel === "saved" ? (
                                    <>
                                        <Check className="w-4 h-4" /> Saved
                                        Successfully!
                                    </>
                                ) : (
                                    <>
                                        <Save className="w-4 h-4" /> Save to
                                        Inventory Database
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Hidden Direct Printing stylesheet injected only for print (highly targeted for labels) */}
            <style
                dangerouslySetInnerHTML={{
                    __html: `
                @media print {
                    /* Hide header, footer, sidebar, buttons, controls */
                    header, footer, nav, button, input, select, .print\\:hidden, #tools-sidebar {
                        display: none !important;
                    }
                    /* Ensure global document margins are zeroed for precise labels */
                    html, body, main {
                        background: white !important;
                        color: black !important;
                        margin: 0 !important;
                        padding: 0 !important;
                        width: 100% !important;
                        height: 100% !important;
                        box-shadow: none !important;
                    }
                    /* Scale target card to printable 80mm x 50mm size */
                    #print-label-card {
                        visibility: visible !important;
                        position: absolute !important;
                        left: 0 !important;
                        top: 0 !important;
                        width: 80mm !important;
                        height: 50mm !important;
                        border: none !important;
                        margin: 0 !important;
                        padding: 4mm !important;
                        box-sizing: border-box !important;
                        display: flex !important;
                        flex-direction: column !important;
                        justify-content: space-between !important;
                    }
                    #print-label-card svg {
                        width: 72mm !important;
                        height: 20mm !important;
                    }
                }
            `,
                }}
            />
        </div>
    );
}
