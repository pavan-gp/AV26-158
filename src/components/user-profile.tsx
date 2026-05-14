'use client'
import { UserCircle, LogOut, Settings, User } from 'lucide-react'
import { Button } from './ui/button'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator, DropdownMenuLabel } from './ui/dropdown-menu'
import { createClient } from '../../supabase/client'
import { useRouter } from 'next/navigation'

export default function UserProfile() {
    const supabase = createClient()
    const router = useRouter()

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="w-10 h-10 rounded-xl bg-foreground/[0.03] border border-border hover:bg-foreground/[0.08] transition-all overflow-hidden group">
                    <UserCircle className="h-5 w-5 text-foreground/40 group-hover:text-foreground transition-colors" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56 p-2 rounded-2xl border-2 border-border bg-background shadow-2xl">
                <DropdownMenuLabel className="px-3 py-2 text-[10px] font-black text-foreground/20 uppercase tracking-[0.2em]">Session Controls</DropdownMenuLabel>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-foreground/60 focus:bg-foreground/[0.03] focus:text-foreground cursor-pointer transition-all">
                    <User className="w-4 h-4" /> Account Details
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-foreground/60 focus:bg-foreground/[0.03] focus:text-foreground cursor-pointer transition-all">
                    <Settings className="w-4 h-4" /> Node Preferences
                </DropdownMenuItem>
                <DropdownMenuSeparator className="bg-border/50" />
                <DropdownMenuItem 
                    onClick={async () => {
                        await supabase.auth.signOut()
                        router.push("/")
                    }}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold text-[#FF3B3B] focus:bg-[#FF3B3B]/10 focus:text-[#FF3B3B] cursor-pointer transition-all"
                >
                    <LogOut className="w-4 h-4" /> Terminate Session
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}