import {
  Box,
  Download,
  Heart,
  House,
  Image as ImageIcon,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Plus,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Upload,
  Zap,
} from "lucide-react";
import { ActionCard } from "@/components/ui/action-card";
import { Barcode } from "@/components/ui/barcode";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CornerFrame } from "@/components/ui/corner-frame";
import { Divider } from "@/components/ui/divider";
import { IconButton } from "@/components/ui/icon-button";
import { NavItem } from "@/components/ui/nav-item";
import { Panel } from "@/components/ui/panel";
import { Photo } from "@/components/ui/photo";
import { Pill } from "@/components/ui/pill";
import { RatioPicker } from "@/components/ui/ratio-picker";
import { TextField } from "@/components/ui/text-field";
import { photo } from "./photos";
import { readTokens } from "./read-tokens";

const brandColors = ["Cream", "Ink", "Mint", "Teal", "Yellow"];
const spacingSteps = [8, 16, 24, 32, 48];

export function FoundationsRow() {
  const tokens = readTokens();

  return (
    <div className="grid gap-6 wide:grid-cols-[575fr_796fr]">
      <Panel title="COLOR PALETTE">
        <ul className="grid grid-cols-3 gap-4 sm:grid-cols-5">
          {brandColors.map((name) => {
            const token = `color-${name.toLowerCase()}`;
            return (
              <li key={name}>
                <div
                  className={`mb-2 h-20 rounded-lg ${name === "Cream" ? "border border-line-strong" : ""}`}
                  style={{ background: `var(--${token})` }}
                />
                <p className="text-small font-semibold">{name}</p>
                <p className="font-display text-small">
                  {tokens.value(token)?.toUpperCase()}
                </p>
              </li>
            );
          })}
        </ul>
      </Panel>

      <Panel title="TYPOGRAPHY">
        <div className="flex flex-1 flex-col gap-6 md:flex-row md:items-center">
          <p
            aria-hidden
            className="origin-left font-display text-hero md:w-36 md:scale-140"
          >
            Aa
          </p>
          <Divider direction="vertical" className="hidden md:block" />
          <Divider className="md:hidden" />
          <div className="flex flex-1 flex-col gap-4">
            <div>
              <p>
                <strong className="font-semibold">Space Grotesk</strong>{" "}
                (Display)
              </p>
              <p className="text-small">Bold for headlines and key sections</p>
            </div>
            <div>
              <p>Inter (Body)</p>
              <p className="text-caption">
                Clean, readable, and versatile for UI and content
              </p>
            </div>
          </div>
          <Divider direction="vertical" className="hidden md:block" />
          <Divider className="md:hidden" />
          <div>
            <p className="font-display text-h1 whitespace-nowrap max-sm:whitespace-normal">
              H1 HEADLINE
            </p>
            <p className="text-caption">48 / Bold</p>
            <p className="font-display text-h2">H2 SUBHEAD</p>
            <p className="text-caption">24 / Semibold</p>
            <p>Body Text</p>
            <p className="text-caption">16 / Regular</p>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export function ComponentsRow() {
  return (
    <div
      id="components"
      className="grid scroll-mt-6 gap-6 md:grid-cols-2 wide:grid-cols-[372fr_326fr_298fr_321fr]"
    >
      <Panel title="BUTTONS">
        <div className="grid grid-cols-2 gap-x-3 gap-y-3 *:px-2">
          <Button icon={<Sparkles aria-hidden className="fill-current" />}>PRIMARY</Button>
          <Button variant="action" icon={<Zap aria-hidden />}>
            ACTION
          </Button>
          <Button variant="outline">SECONDARY</Button>
          <Button variant="outline" icon={<Download aria-hidden />}>
            EXPORT
          </Button>
          <Button variant="ghost">GHOST</Button>
          <Button variant="outline" icon={<Plus aria-hidden />}>
            ADD
          </Button>
        </div>
      </Panel>

      <Panel title="PILLS / TAGS">
        <div className="flex flex-1 flex-col justify-between gap-3">
          <div className="flex justify-between gap-2">
            <Pill icon={<Zap aria-hidden />}>PRO</Pill>
            <Pill variant="stone">FREE</Pill>
            <Pill variant="outline">NEW</Pill>
          </div>
          <div className="flex justify-between gap-2">
            <Pill variant="quiet" dot>
              AI ENHANCED
            </Pill>
            <Pill variant="quiet" icon={<Box aria-hidden />}>
              GENERATED
            </Pill>
          </div>
          <RatioPicker options={["1:1", "4:5", "16:9"]} defaultValue="1:1" />
        </div>
      </Panel>

      <Panel title="FORM ELEMENTS">
        <div className="flex flex-col gap-3">
          <TextField
            label="Email address"
            type="email"
            placeholder="Email address"
            autoComplete="off"
            icon={<Mail aria-hidden />}
          />
          <TextField
            label="Password"
            type="password"
            defaultValue="showcase"
            autoComplete="off"
            icon={<Lock aria-hidden />}
          />
          <Checkbox defaultChecked className="ml-2 md:mt-1">
            Remember me
          </Checkbox>
        </div>
      </Panel>

      <Panel title="CARDS / CONTAINERS">
        <div className="-mx-3">
          <ActionCard
            title="Generate Ad"
            description="Create product ads with AI."
            icon={<ImageIcon aria-hidden />}
          />
        </div>
      </Panel>
    </div>
  );
}

export function PatternsRow() {
  return (
    <div
      id="patterns"
      className="grid scroll-mt-6 gap-6 md:grid-cols-2 wide:grid-cols-[400fr_276fr_326fr_322fr]"
    >
      <Panel title="IMAGE STYLES">
        <div className="grid grid-cols-[131fr_110fr_96fr] gap-2.5">
          <Photo
            src={photo("perfume.jpg")}
            alt="Perfume bottle"
            sizes="135px"
            className="h-34"
          />
          <Photo
            src={photo("lily.jpg")}
            alt="White lily"
            sizes="115px"
            className="h-34"
          />
          <Photo
            src={photo("fabric.jpg")}
            alt="Folded white fabric"
            sizes="100px"
            className="h-34"
          />
        </div>
      </Panel>

      <Panel title="NAVIGATION">
        <nav aria-label="Example side navigation" className="flex flex-col gap-2">
          <NavItem href="#patterns" selected icon={<House aria-hidden />}>
            Home
          </NavItem>
          <NavItem href="#patterns" icon={<Zap aria-hidden />}>
            Plan & Billing
          </NavItem>
          <NavItem href="#patterns" icon={<SlidersHorizontal aria-hidden />}>
            Preferences
          </NavItem>
          <NavItem href="#patterns" icon={<LogOut aria-hidden />}>
            Sign Out
          </NavItem>
        </nav>
      </Panel>

      <Panel title="OTHER ELEMENTS">
        <div className="flex justify-between">
          <IconButton label="Upload">
            <Upload aria-hidden />
          </IconButton>
          <IconButton label="Download">
            <Download aria-hidden />
          </IconButton>
          <IconButton label="Edit">
            <Pencil aria-hidden />
          </IconButton>
          <IconButton label="Delete">
            <Trash2 aria-hidden />
          </IconButton>
          <IconButton label="Like">
            <Heart aria-hidden />
          </IconButton>
        </div>
        <Divider />
        <div className="flex items-center justify-between">
          <CornerFrame size="sm" className="h-14.5 w-19" />
          <Barcode className="h-8.5 w-36" />
        </div>
      </Panel>

      <Panel title="SPACING" note="(8PT SYSTEM)">
        <ul className="flex items-end justify-between pt-2">
          {spacingSteps.map((step) => (
            <li key={step} className="flex flex-col items-center gap-2">
              {/* Drawn at 1.5 times the real step, like the design. */}
              <span
                className={step === 8 ? "rounded-xs bg-mint" : "rounded-sm bg-mint"}
                style={{
                  width: `calc(var(--spacing) * ${(step / 4) * 1.5})`,
                  height: `calc(var(--spacing) * ${(step / 4) * 1.5})`,
                }}
              />
              {step}
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  );
}
