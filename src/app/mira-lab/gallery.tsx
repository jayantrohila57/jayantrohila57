"use client";

import { ArrowRight, CircleAlert, Search } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import * as Ac from "@/components/ui/accordion";
import * as A from "@/components/ui/alert";
import * as AD from "@/components/ui/alert-dialog";
import * as AU from "@/components/ui/autocomplete";
import * as AV from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import * as BC from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import * as CA from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckboxGroup } from "@/components/ui/checkbox-group";
import * as CL from "@/components/ui/collapsible";
import * as CB from "@/components/ui/combobox";
import * as CM from "@/components/ui/command";
import * as CO from "@/components/ui/composer";
import * as CX from "@/components/ui/context-menu";
import * as D from "@/components/ui/dialog";
import * as DR from "@/components/ui/drawer";
import * as E from "@/components/ui/empty";
import * as F from "@/components/ui/field";
import * as FS from "@/components/ui/fieldset";
import { Form } from "@/components/ui/form";
import * as FR from "@/components/ui/frame";
import * as G from "@/components/ui/group";
import { Input } from "@/components/ui/input";
import * as IG from "@/components/ui/input-group";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { Label } from "@/components/ui/label";
import * as M from "@/components/ui/menu";
import * as MT from "@/components/ui/meter";
import * as N from "@/components/ui/number-field";
import * as OT from "@/components/ui/otp-field";
import * as PG from "@/components/ui/pagination";
import * as P from "@/components/ui/popover";
import * as PC from "@/components/ui/preview-card";
import * as PR from "@/components/ui/progress";
import * as R from "@/components/ui/radio-group";
import { ScrollArea } from "@/components/ui/scroll-area";
import * as SG from "@/components/ui/segmented-control";
import * as SL from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import * as SH from "@/components/ui/sheet";
import * as SB from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Spinner } from "@/components/ui/spinner";
import { Switch } from "@/components/ui/switch";
import * as TB from "@/components/ui/table";
import * as TA from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { ToastProvider, toastManager } from "@/components/ui/toast";
import { Toggle } from "@/components/ui/toggle";
import * as TG from "@/components/ui/toggle-group";
import * as TL from "@/components/ui/toolbar";
import * as TT from "@/components/ui/tooltip";

const choices = ["Alpha", "Beta", "Gamma"];
const sizes = ["xs", "sm", "default", "lg", "xl"] as const;
const icons = ["icon-xs", "icon-sm", "icon", "icon-lg", "icon-xl"] as const;
const standard = ["sm", "default", "lg"] as const;

function Example({ name, children }: { name: string; children: ReactNode }) {
  return (
    <section data-example={name} className="min-w-0 rounded-lg border p-3">
      <h2 className="mb-3 text-xs font-medium text-muted-foreground">{name}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

export function Gallery() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const fromQuery =
      new URLSearchParams(location.search).get("theme") === "dark";
    setDark(fromQuery);
    return () => document.documentElement.classList.remove("dark");
  }, []);
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  return (
    <TT.TooltipProvider>
      <ToastProvider>
        <main className="mx-auto max-w-7xl p-4 sm:p-8">
          <header className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-xl font-semibold">COSS · Mira density lab</h1>
              <p className="text-sm text-muted-foreground">
                Development only. Representative controls, variants, and
                overlays.
              </p>
            </div>
            <Button variant="outline" onClick={() => setDark(!dark)}>
              {dark ? "Light mode" : "Dark mode"}
            </Button>
          </header>
          <div className="grid items-start gap-4 sm:grid-cols-2 xl:grid-cols-3">
            <Example name="button">
              <div className="flex flex-wrap items-center gap-2">
                {sizes.map((size) => (
                  <Button key={size} size={size}>
                    <ArrowRight data-icon="inline-start" />
                    {size}
                  </Button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {icons.map((size) => (
                  <Button aria-label={size} key={size} size={size}>
                    <ArrowRight />
                  </Button>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    "default",
                    "secondary",
                    "outline",
                    "ghost",
                    "link",
                    "destructive",
                    "destructive-outline",
                  ] as const
                ).map((variant) => (
                  <Button key={variant} variant={variant}>
                    {variant}
                  </Button>
                ))}
                <Button loading>Loading</Button>
              </div>
            </Example>
            <Example name="input">
              {standard.map((size) => (
                <Input
                  key={size}
                  size={size}
                  aria-label={`${size} input`}
                  placeholder={size}
                />
              ))}
            </Example>
            <Example name="textarea">
              <Textarea aria-label="Notes" placeholder="Notes" />
              <Textarea
                aria-label="Invalid notes"
                aria-invalid="true"
                defaultValue="Invalid"
              />
            </Example>
            <Example name="checkbox">
              <label
                htmlFor="lab-enabled"
                className="inline-flex items-center gap-2"
              >
                <Checkbox id="lab-enabled" defaultChecked />
                Enabled
              </label>
              <label
                htmlFor="lab-disabled"
                className="ms-3 inline-flex items-center gap-2"
              >
                <Checkbox id="lab-disabled" disabled />
                Disabled
              </label>
            </Example>
            <Example name="checkbox-group">
              <CheckboxGroup defaultValue={["a"]}>
                <label
                  htmlFor="lab-checkbox-a"
                  className="flex items-center gap-2"
                >
                  <Checkbox id="lab-checkbox-a" name="a" />
                  First
                </label>
                <label
                  htmlFor="lab-checkbox-b"
                  className="flex items-center gap-2"
                >
                  <Checkbox id="lab-checkbox-b" name="b" />
                  Second
                </label>
              </CheckboxGroup>
            </Example>
            <Example name="radio-group">
              <R.RadioGroup defaultValue="a" aria-label="Radio options">
                <label
                  htmlFor="lab-radio-a"
                  className="flex items-center gap-2"
                >
                  <R.Radio id="lab-radio-a" value="a" />
                  First
                </label>
                <label
                  htmlFor="lab-radio-b"
                  className="flex items-center gap-2"
                >
                  <R.Radio id="lab-radio-b" value="b" />
                  Second
                </label>
              </R.RadioGroup>
            </Example>
            <Example name="switch">
              <label
                htmlFor="lab-switch"
                className="inline-flex items-center gap-2"
              >
                <Switch id="lab-switch" defaultChecked />
                Notifications
              </label>
            </Example>
            <Example name="toggle">
              <div className="flex flex-wrap gap-2">
                {standard.map((size) => (
                  <Toggle
                    key={size}
                    size={size}
                    aria-label={`${size} toggle`}
                    defaultPressed={size === "default"}
                  >
                    {size}
                  </Toggle>
                ))}
              </div>
            </Example>
            <Example name="toggle-group">
              <TG.ToggleGroup defaultValue={["a"]} aria-label="View">
                <TG.ToggleGroupItem value="a">List</TG.ToggleGroupItem>
                <TG.ToggleGroupItem value="b">Grid</TG.ToggleGroupItem>
              </TG.ToggleGroup>
            </Example>
            <Example name="slider">
              <Slider defaultValue={40} aria-label="Volume" />
              <Slider defaultValue={[20, 70]} aria-label="Range" />
              <div className="h-48">
                <Slider
                  orientation="vertical"
                  defaultValue={25}
                  aria-label="Vertical"
                />
              </div>
            </Example>
            <Example name="number-field">
              {standard.map((size) => (
                <N.NumberField key={size} size={size} defaultValue={2}>
                  <N.NumberFieldGroup>
                    <N.NumberFieldDecrement />
                    <N.NumberFieldInput aria-label={`${size} amount`} />
                    <N.NumberFieldIncrement />
                  </N.NumberFieldGroup>
                </N.NumberField>
              ))}
            </Example>
            <Example name="otp-field">
              {(["default", "lg"] as const).map((size) => (
                <OT.OTPField
                  key={size}
                  size={size}
                  length={4}
                  defaultValue="12"
                  aria-label={`${size} code`}
                >
                  <OT.OTPFieldInput />
                  <OT.OTPFieldInput />
                  <OT.OTPFieldSeparator />
                  <OT.OTPFieldInput />
                  <OT.OTPFieldInput />
                </OT.OTPField>
              ))}
            </Example>
            <Example name="input-group">
              <IG.InputGroup>
                <IG.InputGroupAddon>
                  <Search />
                </IG.InputGroupAddon>
                <IG.InputGroupInput
                  aria-label="Search group"
                  placeholder="Search"
                />
                <IG.InputGroupAddon align="inline-end">
                  <Kbd>⌘K</Kbd>
                </IG.InputGroupAddon>
              </IG.InputGroup>
            </Example>
            <Example name="group">
              <G.Group>
                <Button variant="outline">First</Button>
                <G.GroupSeparator />
                <Button variant="outline">Second</Button>
              </G.Group>
              <G.Group orientation="vertical">
                <G.GroupText>Group label</G.GroupText>
                <Button variant="outline">Action</Button>
              </G.Group>
            </Example>
            <Example name="accordion">
              <Ac.Accordion defaultValue={["a"]}>
                <Ac.AccordionItem value="a">
                  <Ac.AccordionTrigger>Details</Ac.AccordionTrigger>
                  <Ac.AccordionPanel>
                    A compact expanded panel.
                  </Ac.AccordionPanel>
                </Ac.AccordionItem>
                <Ac.AccordionItem value="b">
                  <Ac.AccordionTrigger>Another item</Ac.AccordionTrigger>
                  <Ac.AccordionPanel>More text.</Ac.AccordionPanel>
                </Ac.AccordionItem>
              </Ac.Accordion>
            </Example>
            <Example name="alert">
              <A.Alert>
                <CircleAlert />
                <A.AlertTitle>Notice</A.AlertTitle>
                <A.AlertDescription>
                  This can span two lines without crowding the title.
                </A.AlertDescription>
              </A.Alert>
            </Example>
            <Example name="avatar">
              <AV.AvatarGroup>
                <AV.Avatar>
                  <AV.AvatarFallback>JR</AV.AvatarFallback>
                </AV.Avatar>
                <AV.Avatar>
                  <AV.AvatarFallback>MR</AV.AvatarFallback>
                </AV.Avatar>
                <AV.AvatarGroupCount>+2</AV.AvatarGroupCount>
              </AV.AvatarGroup>
            </Example>
            <Example name="badge">
              <div className="flex flex-wrap gap-2">
                <Badge>
                  <ArrowRight />
                  Status
                </Badge>
                <Badge variant="outline">Outline</Badge>
              </div>
            </Example>
            <Example name="card">
              <CA.Card>
                <CA.CardHeader>
                  <CA.CardTitle>Project</CA.CardTitle>
                  <CA.CardDescription>Supporting details</CA.CardDescription>
                  <CA.CardAction>
                    <Button size="icon-xs" aria-label="More">
                      <ArrowRight />
                    </Button>
                  </CA.CardAction>
                </CA.CardHeader>
                <CA.CardPanel>Main content</CA.CardPanel>
                <CA.CardFooter>
                  <Button size="sm">Continue</Button>
                </CA.CardFooter>
              </CA.Card>
            </Example>
            <Example name="calendar">
              <Calendar
                defaultMonth={new Date(2026, 11, 1)}
                selected={new Date(2026, 11, 22)}
                className="max-w-full"
              />
            </Example>
            <Example name="collapsible">
              <CL.Collapsible defaultOpen>
                <CL.CollapsibleTrigger render={<Button variant="outline" />}>
                  Details
                </CL.CollapsibleTrigger>
                <CL.CollapsiblePanel>Expanded details</CL.CollapsiblePanel>
              </CL.Collapsible>
            </Example>
            <Example name="empty">
              <E.Empty>
                <E.EmptyHeader>
                  <E.EmptyMedia variant="icon">
                    <Search />
                  </E.EmptyMedia>
                  <E.EmptyTitle>No projects</E.EmptyTitle>
                  <E.EmptyDescription>Change the filter.</E.EmptyDescription>
                </E.EmptyHeader>
                <E.EmptyContent>
                  <Button size="sm">Clear</Button>
                </E.EmptyContent>
              </E.Empty>
            </Example>
            <Example name="frame">
              <FR.Frame>
                <FR.FrameHeader>
                  <FR.FrameTitle>Group</FR.FrameTitle>
                  <FR.FrameDescription>Supporting text</FR.FrameDescription>
                </FR.FrameHeader>
                <FR.FramePanel>Frame panel</FR.FramePanel>
                <FR.FrameFooter>Frame footer</FR.FrameFooter>
              </FR.Frame>
            </Example>
            <Example name="kbd">
              <KbdGroup>
                <Kbd>⌘</Kbd>
                <Kbd>K</Kbd>
              </KbdGroup>
            </Example>
            <Example name="label">
              <Label htmlFor="gallery-label">Account name</Label>
              <Input id="gallery-label" placeholder="Account name" />
            </Example>
            <Example name="meter">
              <MT.Meter value={30}>
                <MT.MeterLabel>Storage</MT.MeterLabel>
                <MT.MeterValue />
                <MT.MeterTrack>
                  <MT.MeterIndicator />
                </MT.MeterTrack>
              </MT.Meter>
            </Example>
            <Example name="progress">
              <PR.Progress value={66}>
                <PR.ProgressLabel>Progress</PR.ProgressLabel>
                <PR.ProgressValue />
                <PR.ProgressTrack>
                  <PR.ProgressIndicator />
                </PR.ProgressTrack>
              </PR.Progress>
            </Example>
            <Example name="skeleton">
              <Skeleton className="h-8 w-32" />
              <Skeleton className="h-3 w-24" />
            </Example>
            <Example name="spinner">
              <Spinner aria-label="Loading" />
            </Example>
            <Example name="toast">
              <Button
                variant="outline"
                onClick={() =>
                  toastManager.add({
                    title: "Saved",
                    description:
                      "A compact notification with a longer description.",
                    timeout: 0,
                  })
                }
              >
                Show toast
              </Button>
            </Example>
            <Example name="breadcrumb">
              <BC.Breadcrumb>
                <BC.BreadcrumbList>
                  <BC.BreadcrumbItem>
                    <BC.BreadcrumbLink href="#top">Home</BC.BreadcrumbLink>
                  </BC.BreadcrumbItem>
                  <BC.BreadcrumbSeparator />
                  <BC.BreadcrumbItem>
                    <BC.BreadcrumbPage>Library</BC.BreadcrumbPage>
                  </BC.BreadcrumbItem>
                </BC.BreadcrumbList>
              </BC.Breadcrumb>
            </Example>
            <Example name="composer">
              <CO.Composer>
                <CO.ComposerInput placeholder="Write a note…" />
                <CO.ComposerActions>
                  <CO.ComposerActionGroup>
                    <CO.ComposerSubmit aria-label="Send note">
                      <ArrowRight />
                    </CO.ComposerSubmit>
                  </CO.ComposerActionGroup>
                </CO.ComposerActions>
              </CO.Composer>
            </Example>
            <Example name="field">
              <F.Field invalid>
                <F.FieldLabel>Address</F.FieldLabel>
                <Input placeholder="Address" />
                <F.FieldDescription>Use a valid address.</F.FieldDescription>
                <F.FieldError match>Address is required.</F.FieldError>
              </F.Field>
            </Example>
            <Example name="fieldset">
              <FS.Fieldset>
                <FS.FieldsetLegend>Preferences</FS.FieldsetLegend>
                <F.Field>
                  <F.FieldLabel>Name</F.FieldLabel>
                  <Input placeholder="Name" />
                </F.Field>
              </FS.Fieldset>
            </Example>
            <Example name="form">
              <Form onSubmit={(event) => event.preventDefault()}>
                <F.Field>
                  <F.FieldLabel>Message</F.FieldLabel>
                  <Input placeholder="Message" />
                </F.Field>
                <Button type="submit">Submit</Button>
              </Form>
            </Example>
            <Example name="pagination">
              <PG.Pagination>
                <PG.PaginationContent>
                  <PG.PaginationItem>
                    <PG.PaginationPrevious href="#top" />
                  </PG.PaginationItem>
                  <PG.PaginationItem>
                    <PG.PaginationLink href="#top" isActive>
                      1
                    </PG.PaginationLink>
                  </PG.PaginationItem>
                  <PG.PaginationItem>
                    <PG.PaginationNext href="#top" />
                  </PG.PaginationItem>
                </PG.PaginationContent>
              </PG.Pagination>
            </Example>
            <Example name="scroll-area">
              <ScrollArea className="h-16 rounded-md border">
                {choices.map((item) => (
                  <p className="p-1" key={item}>
                    {item}
                  </p>
                ))}
              </ScrollArea>
            </Example>
            <Example name="segmented-control">
              {standard.map((size) => (
                <SG.SegmentedControl key={size} size={size}>
                  <SG.SegmentedControlItem aria-pressed>
                    One
                  </SG.SegmentedControlItem>
                  <SG.SegmentedControlItem>Two</SG.SegmentedControlItem>
                </SG.SegmentedControl>
              ))}
            </Example>
            <Example name="separator">
              <Separator />
              <div className="flex h-7 items-center gap-2">
                Left
                <Separator orientation="vertical" />
                Right
              </div>
            </Example>
            <Example name="sidebar">
              <SB.SidebarProvider className="min-h-0!">
                <SB.Sidebar className="max-w-full" collapsible="none">
                  <SB.SidebarHeader>Workspace</SB.SidebarHeader>
                  <SB.SidebarContent>
                    <SB.SidebarGroup>
                      <SB.SidebarGroupLabel>Navigation</SB.SidebarGroupLabel>
                      <SB.SidebarGroupContent>
                        <SB.SidebarMenu>
                          <SB.SidebarMenuItem>
                            <SB.SidebarMenuButton isActive>
                              <Search />
                              Search
                            </SB.SidebarMenuButton>
                          </SB.SidebarMenuItem>
                        </SB.SidebarMenu>
                      </SB.SidebarGroupContent>
                    </SB.SidebarGroup>
                  </SB.SidebarContent>
                  <SB.SidebarFooter>Footer</SB.SidebarFooter>
                </SB.Sidebar>
              </SB.SidebarProvider>
            </Example>
            <Example name="table">
              {(["default", "card"] as const).map((variant) => (
                <TB.Table key={variant} variant={variant}>
                  <TB.TableHeader>
                    <TB.TableRow>
                      <TB.TableHead>Project</TB.TableHead>
                      <TB.TableHead>Status</TB.TableHead>
                    </TB.TableRow>
                  </TB.TableHeader>
                  <TB.TableBody>
                    <TB.TableRow>
                      <TB.TableCell>Portcn</TB.TableCell>
                      <TB.TableCell>
                        <Badge>Ready</Badge>
                      </TB.TableCell>
                    </TB.TableRow>
                  </TB.TableBody>
                  <TB.TableCaption>{variant} table</TB.TableCaption>
                </TB.Table>
              ))}
            </Example>
            <Example name="tabs">
              {standard.map((size) => (
                <TA.Tabs key={size} defaultValue="a">
                  <TA.TabsList size={size}>
                    <TA.TabsTab value="a">Details</TA.TabsTab>
                    <TA.TabsTab value="b">Activity</TA.TabsTab>
                  </TA.TabsList>
                  <TA.TabsPanel value="a">Selected tab</TA.TabsPanel>
                  <TA.TabsPanel value="b">Activity details</TA.TabsPanel>
                </TA.Tabs>
              ))}
            </Example>
            <Example name="toolbar">
              <TL.Toolbar aria-label="Format">
                <TL.ToolbarGroup>
                  <TL.ToolbarButton
                    render={<Button variant="ghost" size="sm" />}
                  >
                    Bold
                  </TL.ToolbarButton>
                  <TL.ToolbarButton
                    render={<Button variant="ghost" size="sm" />}
                  >
                    Italic
                  </TL.ToolbarButton>
                </TL.ToolbarGroup>
                <TL.ToolbarSeparator />
                <TL.ToolbarInput
                  aria-label="Toolbar search"
                  render={<Input size="sm" />}
                />
              </TL.Toolbar>
            </Example>
            <Example name="alert-dialog">
              <AD.AlertDialog>
                <AD.AlertDialogTrigger render={<Button variant="outline" />}>
                  Open alert dialog
                </AD.AlertDialogTrigger>
                <AD.AlertDialogPopup>
                  <AD.AlertDialogHeader>
                    <AD.AlertDialogTitle>Confirm action</AD.AlertDialogTitle>
                    <AD.AlertDialogDescription>
                      Review before continuing.
                    </AD.AlertDialogDescription>
                  </AD.AlertDialogHeader>
                  <AD.AlertDialogFooter>
                    <AD.AlertDialogClose render={<Button variant="outline" />}>
                      Cancel
                    </AD.AlertDialogClose>
                    <AD.AlertDialogClose render={<Button />}>
                      Confirm
                    </AD.AlertDialogClose>
                  </AD.AlertDialogFooter>
                </AD.AlertDialogPopup>
              </AD.AlertDialog>
            </Example>
            <Example name="dialog">
              <D.Dialog>
                <D.DialogTrigger render={<Button variant="outline" />}>
                  Open dialog
                </D.DialogTrigger>
                <D.DialogPopup>
                  <D.DialogHeader>
                    <D.DialogTitle>Edit project</D.DialogTitle>
                    <D.DialogDescription>
                      Change the display name.
                    </D.DialogDescription>
                  </D.DialogHeader>
                  <D.DialogPanel>
                    <Input aria-label="Project name" defaultValue="Portcn" />
                  </D.DialogPanel>
                  <D.DialogFooter>
                    <D.DialogClose render={<Button />}>Done</D.DialogClose>
                  </D.DialogFooter>
                </D.DialogPopup>
              </D.Dialog>
            </Example>
            <Example name="drawer">
              <DR.Drawer>
                <DR.DrawerTrigger render={<Button variant="outline" />}>
                  Open drawer
                </DR.DrawerTrigger>
                <DR.DrawerPopup showBar>
                  <DR.DrawerHeader>
                    <DR.DrawerTitle>Drawer</DR.DrawerTitle>
                    <DR.DrawerDescription>
                      Drawer supporting text.
                    </DR.DrawerDescription>
                  </DR.DrawerHeader>
                  <DR.DrawerPanel>Drawer content</DR.DrawerPanel>
                  <DR.DrawerFooter>
                    <DR.DrawerClose render={<Button />}>
                      Close drawer
                    </DR.DrawerClose>
                  </DR.DrawerFooter>
                </DR.DrawerPopup>
              </DR.Drawer>
            </Example>
            <Example name="sheet">
              <SH.Sheet>
                <SH.SheetTrigger render={<Button variant="outline" />}>
                  Open sheet
                </SH.SheetTrigger>
                <SH.SheetPopup>
                  <SH.SheetHeader>
                    <SH.SheetTitle>Sheet</SH.SheetTitle>
                    <SH.SheetDescription>
                      Sheet supporting text.
                    </SH.SheetDescription>
                  </SH.SheetHeader>
                  <SH.SheetPanel>Sheet content</SH.SheetPanel>
                  <SH.SheetFooter>
                    <SH.SheetClose render={<Button />}>
                      Close sheet
                    </SH.SheetClose>
                  </SH.SheetFooter>
                </SH.SheetPopup>
              </SH.Sheet>
            </Example>
            <Example name="popover">
              <P.Popover>
                <P.PopoverTrigger render={<Button variant="outline" />}>
                  Open popover
                </P.PopoverTrigger>
                <P.PopoverPopup>
                  <P.PopoverTitle>Preferences</P.PopoverTitle>
                  <P.PopoverDescription>
                    These options apply locally.
                  </P.PopoverDescription>
                </P.PopoverPopup>
              </P.Popover>
            </Example>
            <Example name="preview-card">
              <PC.PreviewCard>
                <PC.PreviewCardTrigger href="#top">
                  Preview link
                </PC.PreviewCardTrigger>
                <PC.PreviewCardPopup>
                  Preview details and supporting copy.
                </PC.PreviewCardPopup>
              </PC.PreviewCard>
            </Example>
            <Example name="tooltip">
              <TT.Tooltip>
                <TT.TooltipTrigger render={<Button variant="outline" />}>
                  Show tooltip
                </TT.TooltipTrigger>
                <TT.TooltipPopup>Tooltip text</TT.TooltipPopup>
              </TT.Tooltip>
            </Example>
            <Example name="menu">
              <M.Menu>
                <M.MenuTrigger render={<Button variant="outline" />}>
                  Open menu
                </M.MenuTrigger>
                <M.MenuPopup>
                  <M.MenuGroup>
                    <M.MenuGroupLabel>Actions</M.MenuGroupLabel>
                    <M.MenuItem>
                      <Search />
                      Search<M.MenuShortcut>⌘K</M.MenuShortcut>
                    </M.MenuItem>
                    <M.MenuCheckboxItem defaultChecked>
                      Visible
                    </M.MenuCheckboxItem>
                  </M.MenuGroup>
                </M.MenuPopup>
              </M.Menu>
            </Example>
            <Example name="context-menu">
              <CX.ContextMenu>
                <CX.ContextMenuTrigger className="block rounded-md border border-dashed p-2">
                  Context menu target
                </CX.ContextMenuTrigger>
                <CX.ContextMenuPopup>
                  <CX.ContextMenuGroup>
                    <CX.ContextMenuGroupLabel>Actions</CX.ContextMenuGroupLabel>
                    <CX.ContextMenuItem>Inspect</CX.ContextMenuItem>
                    <CX.ContextMenuCheckboxItem defaultChecked>
                      Visible
                    </CX.ContextMenuCheckboxItem>
                  </CX.ContextMenuGroup>
                </CX.ContextMenuPopup>
              </CX.ContextMenu>
            </Example>
            <Example name="select">
              {standard.map((size) => (
                <SL.Select key={size} defaultValue="Alpha">
                  <SL.SelectTrigger size={size} aria-label={`${size} select`}>
                    <SL.SelectValue />
                  </SL.SelectTrigger>
                  <SL.SelectPopup>
                    <SL.SelectGroup>
                      {choices.map((item) => (
                        <SL.SelectItem key={item} value={item}>
                          {item}
                        </SL.SelectItem>
                      ))}
                    </SL.SelectGroup>
                  </SL.SelectPopup>
                </SL.Select>
              ))}
            </Example>
            <Example name="combobox">
              <CB.Combobox items={choices}>
                <CB.ComboboxInput
                  placeholder="Find a project"
                  aria-label="Projects"
                  showTrigger
                  showClear
                />
                <CB.ComboboxPopup>
                  <CB.ComboboxEmpty>No results</CB.ComboboxEmpty>
                  <CB.ComboboxList>
                    {(item: string) => (
                      <CB.ComboboxItem key={item} value={item}>
                        {item}
                      </CB.ComboboxItem>
                    )}
                  </CB.ComboboxList>
                </CB.ComboboxPopup>
              </CB.Combobox>
            </Example>
            <Example name="autocomplete">
              <AU.Autocomplete items={choices}>
                <AU.AutocompleteInput
                  aria-label="Autocomplete"
                  placeholder="Type a name"
                  showTrigger
                  showClear
                />
                <AU.AutocompletePopup>
                  <AU.AutocompleteEmpty>No results</AU.AutocompleteEmpty>
                  <AU.AutocompleteList>
                    {(item: string) => (
                      <AU.AutocompleteItem key={item} value={item}>
                        {item}
                      </AU.AutocompleteItem>
                    )}
                  </AU.AutocompleteList>
                </AU.AutocompletePopup>
              </AU.Autocomplete>
            </Example>
            <Example name="command">
              <CM.Command items={choices}>
                <CM.CommandInput
                  aria-label="Command search"
                  placeholder="Search commands"
                />
                <CM.CommandPanel>
                  <CM.CommandList>
                    {(item: string) => (
                      <CM.CommandItem key={item} value={item}>
                        {item}
                        <CM.CommandShortcut>↵</CM.CommandShortcut>
                      </CM.CommandItem>
                    )}
                  </CM.CommandList>
                </CM.CommandPanel>
              </CM.Command>
            </Example>
          </div>
        </main>
      </ToastProvider>
    </TT.TooltipProvider>
  );
}
