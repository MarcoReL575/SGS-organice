"use client"

import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuShortcut, DropdownMenuTrigger } from "@/src/shared/components/ui/dropdown-menu"
import { Button } from "@/src/shared/components/ui/button"
import { IconDotsVertical } from "@tabler/icons-react"
import Link from "next/link"
import { Route } from "next"
import { ReactNode } from "react"
import { VariantButton } from "../types/types"
import { clsx } from "cn"

interface DropdownMenuOptions {
    label: string;
    icon?: ReactNode;
    onCLick?: ()=> void;
    href?: string;
    variant?: VariantButton;
    shortcut?: string;
    disabled?: boolean;
}
interface Props {
    options: DropdownMenuOptions[];
    align?: 'start' | 'center' | 'end';
}

export function DropdownMenuButton({ options, align }: Props) {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger render={<Button variant="outline"><IconDotsVertical /></Button>} />
            <DropdownMenuContent className="w-40 bg-white" align="start">
                <DropdownMenuGroup>
                    {options.map((option, index)=> (
                        <DropdownMenuItem
                            key={`${option.label}-${index}`}
                            disabled={option.disabled}
                            className={clsx('duration-300 transition-all cursor-pointer hover:font-semibold',
                                option.variant === 'destructive' && "hover:text-red-500",
                                option.variant === 'recover' && "hover:text-green-500",
                                option.variant === 'edit' && "hover:text-blue-500",
                            )}
                            onClick={option.href ? undefined : option.onCLick}
                        >
                            {option.href 
                                ?   <Link 
                                        href={option.href as Route} 
                                        className="flex items-center w-full justify-between"
                                    >
                                        {option.label}
                                        {option.icon && (
                                            <DropdownMenuShortcut>
                                                {option.icon}
                                            </DropdownMenuShortcut>
                                        )} 
                                    </Link>
                                :   <>
                                        {option.label}

                                        {option.icon && (
                                            <DropdownMenuShortcut>
                                                {option.icon}
                                            </DropdownMenuShortcut>
                                        )}
                                    </>
                            }
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
