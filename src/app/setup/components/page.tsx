"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Slider } from "@/components/ui/slider";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
  DrawerFooter,
  DrawerClose,
} from "@/components/ui/drawer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
  PaginationEllipsis,
} from "@/components/ui/pagination";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Toggle } from "@/components/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Kbd } from "@/components/ui/kbd";
import { Spinner } from "@/components/ui/spinner";
import {
  AlertCircle,
  CheckCircle2,
  Info,
  Home,
  User,
  Settings,
  Bell,
  Mail,
  Search,
  Plus,
  Pencil,
  Trash2,
  Heart,
  Star,
  ArrowRight,
  Download,
  Upload,
  Calendar,
  Clock,
  MapPin,
  Phone,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  ChevronDown,
  MoreHorizontal,
  ChevronsUpDown,
} from "lucide-react";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, XAxis, YAxis } from "recharts";

const chartData = [
  { month: "Jan", value: 186 },
  { month: "Feb", value: 305 },
  { month: "Mar", value: 237 },
  { month: "Apr", value: 173 },
  { month: "May", value: 409 },
  { month: "Jun", value: 214 },
];

const chartConfig = {
  value: { label: "Visitors", color: "var(--chart-1)" },
};

const sampleTableData = [
  { name: "Jane Cooper", email: "jane@example.com", role: "Admin", status: "Active" },
  { name: "John Smith", email: "john@example.com", role: "Editor", status: "Active" },
  { name: "Sam Wilson", email: "sam@example.com", role: "Viewer", status: "Inactive" },
];

const icons = [
  { icon: Home, label: "Home" },
  { icon: User, label: "User" },
  { icon: Settings, label: "Settings" },
  { icon: Bell, label: "Bell" },
  { icon: Mail, label: "Mail" },
  { icon: Search, label: "Search" },
  { icon: Plus, label: "Plus" },
  { icon: Pencil, label: "Edit" },
  { icon: Trash2, label: "Trash" },
  { icon: Heart, label: "Heart" },
  { icon: Star, label: "Star" },
  { icon: ArrowRight, label: "Arrow" },
  { icon: Download, label: "Download" },
  { icon: Upload, label: "Upload" },
  { icon: Calendar, label: "Calendar" },
  { icon: Clock, label: "Clock" },
  { icon: MapPin, label: "MapPin" },
  { icon: Phone, label: "Phone" },
];

export default function ComponentsPage() {
  const [progress, setProgress] = useState(65);
  const [collapsibleOpen, setCollapsibleOpen] = useState(false);

  const sections = [
    { id: "accordion", label: "Accordion" },
    { id: "alerts", label: "Alerts" },
    { id: "aspect-ratio", label: "Aspect Ratio" },
    { id: "badges", label: "Badges" },
    { id: "breadcrumb", label: "Breadcrumb" },
    { id: "buttons", label: "Buttons" },
    { id: "cards", label: "Cards" },
    { id: "chart", label: "Chart" },
    { id: "collapsible", label: "Collapsible" },
    { id: "dialog", label: "Dialog" },
    { id: "drawer", label: "Drawer" },
    { id: "dropdown", label: "Dropdown Menu" },
    { id: "hover-card", label: "Hover Card" },
    { id: "icons", label: "Icons" },
    { id: "inputs", label: "Inputs & Form Controls" },
    { id: "kbd", label: "Keyboard Shortcuts" },
    { id: "pagination", label: "Pagination" },
    { id: "popover", label: "Popover" },
    { id: "progress", label: "Progress & Slider" },
    { id: "scroll-area", label: "Scroll Area" },
    { id: "sheet", label: "Sheet" },
    { id: "skeleton", label: "Skeleton Loading" },
    { id: "spinner", label: "Spinner" },
    { id: "table", label: "Table" },
    { id: "tabs", label: "Tabs" },
    { id: "toast", label: "Toast Notifications" },
    { id: "toggle", label: "Toggle & Toggle Group" },
    { id: "tooltips", label: "Tooltips & Avatars" },
  ];

  return (
    <div className="space-y-12">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Component Gallery</h1>
        <p className="mt-2 text-muted-foreground">
          A visual reference of all available UI components. Browse more at{" "}
          <a
            href="https://ui.shadcn.com/docs/components"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            shadcn/ui
          </a>
          .
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <p className="mb-3 text-sm font-medium">Jump to:</p>
          <div className="flex flex-wrap gap-2">
            {sections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                {s.label}
              </a>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Accordion */}
      <section id="accordion" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Accordion</h2>
        <Accordion type="single" collapsible className="w-full max-w-lg">
          <AccordionItem value="item-1">
            <AccordionTrigger>What is this template?</AccordionTrigger>
            <AccordionContent>
              A starter template for rapid prototyping with Next.js, Tailwind CSS, shadcn/ui, Supabase, and Claude AI.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>How do I add new components?</AccordionTrigger>
            <AccordionContent>
              All 56 shadcn/ui components are already installed. Just import them and start using them.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-3">
            <AccordionTrigger>Can I customize the theme?</AccordionTrigger>
            <AccordionContent>
              Yes! Edit the CSS variables in globals.css or pick a pre-made theme from the shadcn/ui themes page.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </section>

      <Separator />

      {/* Alerts */}
      <section id="alerts" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Alerts</h2>
        <div className="space-y-3">
          <Alert>
            <Info className="h-4 w-4" />
            <AlertTitle>Information</AlertTitle>
            <AlertDescription>This is an informational alert message.</AlertDescription>
          </Alert>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>Something went wrong. Please try again.</AlertDescription>
          </Alert>
        </div>
      </section>

      <Separator />

      {/* Aspect Ratio */}
      <section id="aspect-ratio" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Aspect Ratio</h2>
        <div className="max-w-sm">
          <AspectRatio ratio={16 / 9} className="rounded-md bg-muted">
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              16:9 aspect ratio container
            </div>
          </AspectRatio>
        </div>
      </section>

      <Separator />

      {/* Badges */}
      <section id="badges" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Badges</h2>
        <div className="flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </div>
      </section>

      <Separator />

      {/* Breadcrumb */}
      <section id="breadcrumb" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Breadcrumb</h2>
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbLink href="#">Projects</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Current Page</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </section>

      <Separator />

      {/* Buttons */}
      <section id="buttons" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Buttons</h2>
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </div>
        <div className="flex flex-wrap gap-3">
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
          <Button size="icon"><Plus className="h-4 w-4" /></Button>
        </div>
      </section>

      <Separator />

      {/* Cards */}
      <section id="cards" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Cards</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <CardTitle>Card Title</CardTitle>
              <CardDescription>A short description of this card&apos;s content.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">This is some example content inside a card component.</p>
            </CardContent>
            <CardFooter>
              <Button size="sm">Action</Button>
            </CardFooter>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Statistics</CardTitle>
              <CardDescription>Monthly overview</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">2,847</div>
              <p className="text-sm text-muted-foreground">+12.5% from last month</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Team Members</CardTitle>
              <CardDescription>3 active members</CardDescription>
            </CardHeader>
            <CardContent className="flex -space-x-2">
              <Avatar className="border-2 border-background"><AvatarFallback>JC</AvatarFallback></Avatar>
              <Avatar className="border-2 border-background"><AvatarFallback>JS</AvatarFallback></Avatar>
              <Avatar className="border-2 border-background"><AvatarFallback>SW</AvatarFallback></Avatar>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      {/* Chart */}
      <section id="chart" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Chart</h2>
        <Card>
          <CardHeader>
            <CardTitle>Monthly Visitors</CardTitle>
            <CardDescription>January – June</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <BarChart data={chartData}>
                <XAxis dataKey="month" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" fill="var(--color-value)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Collapsible */}
      <section id="collapsible" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Collapsible</h2>
        <Collapsible open={collapsibleOpen} onOpenChange={setCollapsibleOpen} className="w-full max-w-lg space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-semibold">3 items hidden</h4>
            <CollapsibleTrigger asChild>
              <Button variant="ghost" size="sm">
                <ChevronsUpDown className="h-4 w-4" />
              </Button>
            </CollapsibleTrigger>
          </div>
          <div className="rounded-md border px-4 py-3 text-sm">Visible item</div>
          <CollapsibleContent className="space-y-2">
            <div className="rounded-md border px-4 py-3 text-sm">Hidden item 1</div>
            <div className="rounded-md border px-4 py-3 text-sm">Hidden item 2</div>
            <div className="rounded-md border px-4 py-3 text-sm">Hidden item 3</div>
          </CollapsibleContent>
        </Collapsible>
      </section>

      <Separator />

      {/* Dialog */}
      <section id="dialog" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Dialog</h2>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline">Open Dialog</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Dialog Title</DialogTitle>
              <DialogDescription>
                This is a dialog component. It can contain any content and actions.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <p className="text-sm text-muted-foreground">Dialog body content goes here.</p>
            </div>
            <DialogFooter>
              <Button variant="outline">Cancel</Button>
              <Button>Confirm</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </section>

      <Separator />

      {/* Drawer */}
      <section id="drawer" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Drawer (Bottom Panel)</h2>
        <Drawer>
          <DrawerTrigger asChild>
            <Button variant="outline">Open Drawer</Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Drawer Title</DrawerTitle>
              <DrawerDescription>A drawer slides up from the bottom. Common on mobile.</DrawerDescription>
            </DrawerHeader>
            <div className="px-4 py-6">
              <p className="text-sm text-muted-foreground">Drawer content goes here.</p>
            </div>
            <DrawerFooter>
              <Button>Submit</Button>
              <DrawerClose asChild>
                <Button variant="outline">Cancel</Button>
              </DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>
      </section>

      <Separator />

      {/* Dropdown Menu */}
      <section id="dropdown" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Dropdown Menu</h2>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">
              Open Menu <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem><User className="mr-2 h-4 w-4" /> Profile</DropdownMenuItem>
            <DropdownMenuItem><Settings className="mr-2 h-4 w-4" /> Settings</DropdownMenuItem>
            <DropdownMenuItem><Mail className="mr-2 h-4 w-4" /> Messages</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive">Log out</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </section>

      <Separator />

      {/* Hover Card */}
      <section id="hover-card" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Hover Card</h2>
        <HoverCard>
          <HoverCardTrigger asChild>
            <Button variant="link" className="px-0">Hover over me</Button>
          </HoverCardTrigger>
          <HoverCardContent className="w-80">
            <div className="flex gap-4">
              <Avatar><AvatarFallback>JC</AvatarFallback></Avatar>
              <div className="space-y-1">
                <h4 className="text-sm font-semibold">Jane Cooper</h4>
                <p className="text-sm text-muted-foreground">UX Designer — Joined March 2026</p>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </section>

      <Separator />

      {/* Icons */}
      <section id="icons" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Icons (Sample from Lucide)</h2>
        <div className="grid grid-cols-6 gap-4 sm:grid-cols-9">
          {icons.map(({ icon: Icon, label }) => (
            <Tooltip key={label}>
              <TooltipTrigger asChild>
                <div className="flex flex-col items-center gap-1.5 rounded-md p-3 transition-colors hover:bg-accent">
                  <Icon className="h-5 w-5" />
                  <span className="text-[10px] text-muted-foreground">{label}</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>{label}</TooltipContent>
            </Tooltip>
          ))}
        </div>
        <p className="text-sm text-muted-foreground">
          Browse all 1,400+ icons at{" "}
          <a
            href="https://lucide.dev/icons"
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-foreground underline underline-offset-4"
          >
            lucide.dev/icons
          </a>
        </p>
      </section>

      <Separator />

      {/* Inputs & Forms */}
      <section id="inputs" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Inputs &amp; Form Controls</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="demo-input">Text Input</Label>
            <Input id="demo-input" placeholder="Type something..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="demo-textarea">Textarea</Label>
            <Textarea id="demo-textarea" placeholder="Write a longer message..." />
          </div>
          <div className="space-y-2">
            <Label>Select</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose an option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="option1">Option 1</SelectItem>
                <SelectItem value="option2">Option 2</SelectItem>
                <SelectItem value="option3">Option 3</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Switch id="demo-switch" />
              <Label htmlFor="demo-switch">Toggle switch</Label>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox id="demo-checkbox" />
              <Label htmlFor="demo-checkbox">Checkbox option</Label>
            </div>
          </div>
          <div className="space-y-3">
            <Label>Radio Group</Label>
            <RadioGroup defaultValue="option1">
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option1" id="r1" />
                <Label htmlFor="r1" className="font-normal">Option One</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option2" id="r2" />
                <Label htmlFor="r2" className="font-normal">Option Two</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="option3" id="r3" />
                <Label htmlFor="r3" className="font-normal">Option Three</Label>
              </div>
            </RadioGroup>
          </div>
        </div>
      </section>

      <Separator />

      {/* Kbd */}
      <section id="kbd" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Keyboard Shortcuts (Kbd)</h2>
        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span>Save: <Kbd>⌘</Kbd> + <Kbd>S</Kbd></span>
          <span>Search: <Kbd>⌘</Kbd> + <Kbd>K</Kbd></span>
          <span>Undo: <Kbd>⌘</Kbd> + <Kbd>Z</Kbd></span>
        </div>
      </section>

      <Separator />

      {/* Pagination */}
      <section id="pagination" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Pagination</h2>
        <Pagination>
          <PaginationContent>
            <PaginationItem><PaginationPrevious href="#" /></PaginationItem>
            <PaginationItem><PaginationLink href="#" isActive>1</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">2</PaginationLink></PaginationItem>
            <PaginationItem><PaginationLink href="#">3</PaginationLink></PaginationItem>
            <PaginationItem><PaginationEllipsis /></PaginationItem>
            <PaginationItem><PaginationNext href="#" /></PaginationItem>
          </PaginationContent>
        </Pagination>
      </section>

      <Separator />

      {/* Popover */}
      <section id="popover" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Popover</h2>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline">Open Popover</Button>
          </PopoverTrigger>
          <PopoverContent className="w-80">
            <div className="space-y-2">
              <h4 className="font-medium">Popover Title</h4>
              <p className="text-sm text-muted-foreground">
                Popovers display rich content in a floating panel anchored to a trigger element.
              </p>
            </div>
          </PopoverContent>
        </Popover>
      </section>

      <Separator />

      {/* Progress & Slider */}
      <section id="progress" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Progress &amp; Slider</h2>
        <div className="space-y-6">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span className="text-muted-foreground">{progress}%</span>
            </div>
            <Progress value={progress} />
          </div>
          <div className="space-y-2">
            <Label>Slider (adjusts progress above)</Label>
            <Slider value={[progress]} onValueChange={(v) => setProgress(v[0])} max={100} step={1} />
          </div>
        </div>
      </section>

      <Separator />

      {/* Scroll Area */}
      <section id="scroll-area" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Scroll Area</h2>
        <ScrollArea className="h-48 w-full max-w-sm rounded-md border p-4">
          <div className="space-y-4">
            {Array.from({ length: 20 }, (_, i) => (
              <div key={i} className="text-sm">
                Scrollable item {i + 1}
              </div>
            ))}
          </div>
        </ScrollArea>
      </section>

      <Separator />

      {/* Sheet */}
      <section id="sheet" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Sheet (Side Panel)</h2>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="outline">Open Sheet</Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Sheet Title</SheetTitle>
              <SheetDescription>
                A sheet slides in from the side. Great for settings panels, filters, or detail views.
              </SheetDescription>
            </SheetHeader>
            <div className="py-6">
              <p className="text-sm text-muted-foreground">Sheet content goes here.</p>
            </div>
          </SheetContent>
        </Sheet>
      </section>

      <Separator />

      {/* Skeleton Loading */}
      <section id="skeleton" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Skeleton Loading</h2>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center space-x-4">
              <Skeleton className="h-12 w-12 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-[250px]" />
                <Skeleton className="h-4 w-[200px]" />
              </div>
            </div>
            <div className="mt-6 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-[80%]" />
              <Skeleton className="h-4 w-[60%]" />
            </div>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Spinner */}
      <section id="spinner" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Spinner</h2>
        <div className="flex items-center gap-4">
          <Spinner />
          <span className="text-sm text-muted-foreground">Loading...</span>
        </div>
      </section>

      <Separator />

      {/* Table */}
      <section id="table" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Table</h2>
        <Card>
          <CardContent className="pt-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {sampleTableData.map((row) => (
                  <TableRow key={row.email}>
                    <TableCell className="font-medium">{row.name}</TableCell>
                    <TableCell>{row.email}</TableCell>
                    <TableCell>{row.role}</TableCell>
                    <TableCell>
                      <Badge variant={row.status === "Active" ? "default" : "secondary"}>
                        {row.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>

      <Separator />

      {/* Tabs */}
      <section id="tabs" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Tabs</h2>
        <Tabs defaultValue="tab1">
          <TabsList>
            <TabsTrigger value="tab1">Overview</TabsTrigger>
            <TabsTrigger value="tab2">Details</TabsTrigger>
            <TabsTrigger value="tab3">Settings</TabsTrigger>
          </TabsList>
          <TabsContent value="tab1">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">This is the overview tab content.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="tab2">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">This is the details tab content.</p>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="tab3">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-muted-foreground">This is the settings tab content.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </section>

      <Separator />

      {/* Toast Notifications */}
      <section id="toast" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Toast Notifications</h2>
        <div className="flex flex-wrap gap-3">
          <Button variant="outline" onClick={() => toast.success("Success! Your changes have been saved.")}>
            <CheckCircle2 className="mr-2 h-4 w-4" /> Show Success Toast
          </Button>
          <Button variant="outline" onClick={() => toast.error("Something went wrong. Please try again.")}>
            <AlertCircle className="mr-2 h-4 w-4" /> Show Error Toast
          </Button>
          <Button variant="outline" onClick={() => toast.info("Here's some useful information.")}>
            <Info className="mr-2 h-4 w-4" /> Show Info Toast
          </Button>
        </div>
      </section>

      <Separator />

      {/* Toggle & Toggle Group */}
      <section id="toggle" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Toggle &amp; Toggle Group</h2>
        <div className="space-y-4">
          <div className="flex gap-2">
            <Toggle aria-label="Toggle bold"><Bold className="h-4 w-4" /></Toggle>
            <Toggle aria-label="Toggle italic"><Italic className="h-4 w-4" /></Toggle>
            <Toggle aria-label="Toggle underline"><Underline className="h-4 w-4" /></Toggle>
          </div>
          <div>
            <p className="mb-2 text-sm text-muted-foreground">Toggle Group (single selection):</p>
            <ToggleGroup type="single" defaultValue="left">
              <ToggleGroupItem value="left" aria-label="Align left"><AlignLeft className="h-4 w-4" /></ToggleGroupItem>
              <ToggleGroupItem value="center" aria-label="Align center"><AlignCenter className="h-4 w-4" /></ToggleGroupItem>
              <ToggleGroupItem value="right" aria-label="Align right"><AlignRight className="h-4 w-4" /></ToggleGroupItem>
            </ToggleGroup>
          </div>
        </div>
      </section>

      <Separator />

      {/* Tooltips & Avatars */}
      <section id="tooltips" className="space-y-4 scroll-mt-20">
        <h2 className="text-xl font-semibold">Tooltips &amp; Avatars</h2>
        <div className="flex items-center gap-4">
          <Tooltip>
            <TooltipTrigger asChild>
              <Avatar><AvatarFallback>JC</AvatarFallback></Avatar>
            </TooltipTrigger>
            <TooltipContent>Jane Cooper</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Avatar><AvatarFallback>JS</AvatarFallback></Avatar>
            </TooltipTrigger>
            <TooltipContent>John Smith</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger asChild>
              <Avatar><AvatarFallback>SW</AvatarFallback></Avatar>
            </TooltipTrigger>
            <TooltipContent>Sam Wilson</TooltipContent>
          </Tooltip>
          <p className="text-sm text-muted-foreground">← Hover for tooltips</p>
        </div>
      </section>
    </div>
  );
}
