import { CheckIcon, DownArrowIcon } from '@/assets/reactIcons';
import {
    DropdownMenu,
    DropdownMenuTrigger,
    DropdownMenuContent,
    DropdownMenuRadioGroup,
    DropdownMenuRadioItem,
} from './DropdownStates';
import { Button } from '@/shared/components/Reusable/button';

export function FilterDropdown({ title, value, options, onValueChange, rightIcon = true, ClassName }) {
    const selectedLabel = options.find((opt) => opt.value === value)?.label || 'All';
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className={`w-full flex !justify-between text-sm ${ClassName || ''}`}>
                    {title && `${title}:`} {selectedLabel || 'All'}{' '}
                    {rightIcon && <DownArrowIcon />}
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="min-w-[8rem]">
                <DropdownMenuRadioGroup value={value} onValueChange={(val) => onValueChange(val)}>
                    {options.map((opt) => (
                        <DropdownMenuRadioItem
                            key={opt.value}
                            value={opt.value}
                            SelectIcon={<CheckIcon />}
                        >
                            {opt.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
