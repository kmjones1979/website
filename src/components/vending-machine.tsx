"use client";

import { useState } from "react";
import { ShoppingCart, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { snacks, type Snack } from "@/data/snacks";
import { cn } from "@/lib/utils";

function formatPrice(price: number) {
    return new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        minimumFractionDigits: 2,
    }).format(price);
}

export function VendingMachine() {
    const [cart, setCart] = useState<Snack[]>([]);
    const [dispensed, setDispensed] = useState<Snack | null>(null);
    const [dialogOpen, setDialogOpen] = useState(false);

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const addToCart = (snack: Snack) => {
        setCart((prev) => [...prev, snack]);
    };

    const vend = () => {
        if (cart.length === 0) return;
        const lastItem = cart[cart.length - 1];
        setDispensed(lastItem);
        setCart([]);
        setDialogOpen(true);
    };

    const clearCart = () => setCart([]);

    return (
        <div className="min-h-screen bg-gradient-to-b from-amber-950/20 via-stone-100 to-amber-950/10 dark:from-amber-950/40 dark:via-stone-950 dark:to-amber-950/30">
            {/* Vending machine frame */}
            <div className="mx-auto max-w-5xl px-4 py-8">
                <header className="mb-10 text-center">
                    <h1 className="font-black text-4xl tracking-tight text-amber-800 dark:text-amber-200 sm:text-5xl">
                        SNACK VEND
                    </h1>
                    <p className="mt-2 text-stone-600 dark:text-stone-400">
                        Pick a snack. Insert vibes. Enjoy.
                    </p>
                </header>

                <div className="rounded-3xl border-4 border-amber-800/80 bg-gradient-to-b from-amber-100 to-amber-200/80 p-6 shadow-2xl dark:border-amber-600/80 dark:from-amber-900/60 dark:to-amber-800/40 sm:p-8">
                    {/* Slot grid */}
                    <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                        {snacks.map((snack) => (
                            <Card
                                key={snack.id}
                                className={cn(
                                    "overflow-hidden border-2 border-amber-700/30 bg-white/90 shadow-md transition-all hover:scale-[1.02] hover:shadow-lg dark:border-amber-600/30 dark:bg-stone-900/90",
                                    "ring-amber-500/20 hover:ring-2",
                                )}
                            >
                                <CardHeader className="pb-2 pt-4">
                                    <div className="flex items-center justify-between">
                                        <Badge
                                            variant="secondary"
                                            className="font-mono text-xs text-amber-800 dark:text-amber-200"
                                        >
                                            {snack.slot}
                                        </Badge>
                                    </div>
                                    <div className="flex h-14 items-center justify-center text-4xl">
                                        {snack.emoji}
                                    </div>
                                    <CardTitle className="text-center text-base">
                                        {snack.name}
                                    </CardTitle>
                                    <CardDescription className="text-center font-semibold text-amber-700 dark:text-amber-300">
                                        {formatPrice(snack.price)}
                                    </CardDescription>
                                </CardHeader>
                                <CardFooter className="p-3 pt-0">
                                    <Button
                                        className="w-full bg-amber-600 font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600"
                                        size="sm"
                                        onClick={() => addToCart(snack)}
                                    >
                                        Add to cart
                                    </Button>
                                </CardFooter>
                            </Card>
                        ))}
                    </div>

                    {/* Cart & vend bar */}
                    <div className="flex flex-col gap-4 rounded-2xl border-2 border-amber-700/40 bg-amber-50/80 p-4 dark:border-amber-600/40 dark:bg-amber-950/40 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-600 text-white dark:bg-amber-500">
                                <ShoppingCart className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="font-semibold text-stone-800 dark:text-stone-200">
                                    {cart.length} item
                                    {cart.length !== 1 ? "s" : ""} in cart
                                </p>
                                <p className="text-lg font-bold text-amber-800 dark:text-amber-200">
                                    Total: {formatPrice(total)}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={clearCart}
                                disabled={cart.length === 0}
                                className="border-amber-700/50 text-amber-800 hover:bg-amber-100 dark:border-amber-500/50 dark:text-amber-200 dark:hover:bg-amber-900/50"
                            >
                                Clear cart
                            </Button>
                            <Button
                                onClick={vend}
                                disabled={cart.length === 0}
                                className="bg-amber-600 font-semibold text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600"
                            >
                                <Package className="mr-2 h-4 w-4" />
                                Vend
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Dispensed dialog */}
            <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                <DialogContent className="border-amber-200 bg-amber-50/95 dark:border-amber-800 dark:bg-amber-950/95">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2 text-amber-800 dark:text-amber-200">
                            <span className="text-4xl">{dispensed?.emoji}</span>
                            Enjoy your snack!
                        </DialogTitle>
                        <DialogDescription>
                            Your {dispensed?.name} has been dispensed. Have a
                            great day!
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            onClick={() => setDialogOpen(false)}
                            className="bg-amber-600 text-white hover:bg-amber-700 dark:bg-amber-500 dark:hover:bg-amber-600"
                        >
                            Thanks!
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
