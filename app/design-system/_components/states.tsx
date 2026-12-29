import {
  Bell,
  Download,
  House,
  Image as ImageIcon,
  Mail,
  Lock,
  Tag,
  Zap,
} from "lucide-react";
import type { ReactNode } from "react";
import { ActionCard } from "@/components/ui/action-card";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { IconButton } from "@/components/ui/icon-button";
import { Logo } from "@/components/ui/logo";
import { NavItem } from "@/components/ui/nav-item";
import { Panel } from "@/components/ui/panel";
import { Photo } from "@/components/ui/photo";
import { RatioOption } from "@/components/ui/ratio-picker";
import { TextField } from "@/components/ui/text-field";
import { TopNavLink } from "@/components/ui/top-nav-link";

function Row({ name, children }: { name: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-3">
      <h3 className="font-semibold">{name}</h3>
      <div className="flex flex-wrap items-start gap-x-6 gap-y-4">{children}</div>
    </div>
  );
}

function State({
  name,
  wide,
  children,
}: {
  name: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`flex flex-col gap-2 ${wide ? "w-full sm:w-72" : ""}`}>
      <p className="text-caption text-ink-muted">{name}</p>
      {children}
    </div>
  );
}

const forced = [
  { name: "Hover", show: "hover" },
  { name: "Focus", show: "focus" },
  { name: "Pressed", show: "pressed" },
];
const hoverAndFocus = forced.slice(0, 2);

export function States() {
  return (
    <Panel id="guidelines" title="STATES" className="scroll-mt-6 gap-8">
      {(["primary", "action", "outline", "ghost"] as const).map((variant) => (
        <Row key={variant} name={`Button, ${variant}`}>
          <State name="Rest">
            <Button variant={variant}>GENERATE</Button>
          </State>
          {forced.map(({ name, show }) => (
            <State key={show} name={name}>
              <Button variant={variant} data-show={show}>
                GENERATE
              </Button>
            </State>
          ))}
          <State name="Disabled">
            <Button variant={variant} disabled>
              GENERATE
            </Button>
          </State>
          <State name="Loading">
            <Button variant={variant} loading>
              GENERATE
            </Button>
          </State>
        </Row>
      ))}

      {(["square", "round"] as const).map((shape) => {
        const icon =
          shape === "square" ? <Download aria-hidden /> : <Bell aria-hidden />;
        return (
          <Row key={shape} name={`Icon button, ${shape}`}>
            <State name="Rest">
              <IconButton shape={shape} label="Rest example">
                {icon}
              </IconButton>
            </State>
            {forced.map(({ name, show }) => (
              <State key={show} name={name}>
                <IconButton
                  shape={shape}
                  label={`${name} example`}
                  data-show={show}
                >
                  {icon}
                </IconButton>
              </State>
            ))}
            <State name="Disabled">
              <IconButton shape={shape} label="Disabled example" disabled>
                {icon}
              </IconButton>
            </State>
          </Row>
        );
      })}

      <Row name="Aspect ratio">
        <State name="Rest">
          <RatioOption name="ratio-rest" value="4:5" />
        </State>
        {hoverAndFocus.map(({ name, show }) => (
          <State key={show} name={name}>
            <RatioOption name={`ratio-${show}`} value="4:5" data-show={show} />
          </State>
        ))}
        <State name="Selected">
          <RatioOption name="ratio-selected" value="4:5" defaultChecked />
        </State>
        <State name="Disabled">
          <RatioOption name="ratio-disabled" value="4:5" disabled />
        </State>
      </Row>

      <Row name="Text field">
        <State name="Rest" wide>
          <TextField
            label="Email, rest"
            placeholder="Email address"
            icon={<Mail aria-hidden />}
          />
        </State>
        {hoverAndFocus.map(({ name, show }) => (
          <State key={show} name={name} wide>
            <TextField
              label={`Email, ${show}`}
              placeholder="Email address"
              icon={<Mail aria-hidden />}
              data-show={show}
            />
          </State>
        ))}
        <State name="Filled" wide>
          <TextField
            label="Email, filled"
            defaultValue="you@example.com"
            icon={<Mail aria-hidden />}
          />
        </State>
        <State name="Error" wide>
          <TextField
            label="Email, error"
            defaultValue="you@example"
            icon={<Mail aria-hidden />}
            error="Enter a full email address."
          />
        </State>
        <State name="Disabled" wide>
          <TextField
            label="Email, disabled"
            placeholder="Email address"
            icon={<Mail aria-hidden />}
            disabled
          />
        </State>
        <State name="Password with a visible label" wide>
          <TextField
            label="Password"
            showLabel
            type="password"
            defaultValue="showcase"
            autoComplete="off"
            icon={<Lock aria-hidden />}
          />
        </State>
      </Row>

      <Row name="Checkbox">
        <State name="Off">
          <Checkbox>Remember me</Checkbox>
        </State>
        <State name="On">
          <Checkbox defaultChecked>Remember me</Checkbox>
        </State>
        {hoverAndFocus.map(({ name, show }) => (
          <State key={show} name={name}>
            <Checkbox data-show={show}>Remember me</Checkbox>
          </State>
        ))}
        <State name="Disabled">
          <Checkbox disabled>Remember me</Checkbox>
        </State>
        <State name="On, disabled">
          <Checkbox defaultChecked disabled>
            Remember me
          </Checkbox>
        </State>
      </Row>

      <Row name="Action card">
        {[{ name: "Rest", show: undefined }, ...forced].map(
          ({ name, show }) => (
            <State key={name} name={name} wide>
              <ActionCard
                title="Generate Ad"
                description="Create product ads with AI."
                icon={<ImageIcon aria-hidden />}
                data-show={show}
              />
            </State>
          ),
        )}
        <State name="Disabled" wide>
          <ActionCard
            title="Generate Ad"
            description="Create product ads with AI."
            icon={<ImageIcon aria-hidden />}
            disabled
          />
        </State>
      </Row>

      <Row name="Side navigation item">
        {[{ name: "Rest", show: undefined }, ...forced].map(
          ({ name, show }) => (
            <State key={name} name={name} wide>
              <NavItem
                href="#guidelines"
                icon={<Zap aria-hidden />}
                data-show={show}
              >
                Plan & Billing
              </NavItem>
            </State>
          ),
        )}
        <State name="Selected" wide>
          <NavItem href="#guidelines" icon={<House aria-hidden />} selected>
            Home
          </NavItem>
        </State>
      </Row>

      <Row name="Header link">
        {[{ name: "Rest", show: undefined }, ...hoverAndFocus].map(
          ({ name, show }) => (
            <State key={name} name={name}>
              <TopNavLink
                href="#guidelines"
                icon={<Tag aria-hidden />}
                data-show={show}
              >
                PRICING
              </TopNavLink>
            </State>
          ),
        )}
        <State name="Selected">
          <TopNavLink href="#guidelines" icon={<Tag aria-hidden />} selected>
            PRICING
          </TopNavLink>
        </State>
      </Row>

      <Row name="Without a photo">
        <State name="Avatar">
          <Avatar name="Ad Muse" />
        </State>
        <State name="Photo">
          <Photo alt="Example" sizes="112px" className="size-28" />
        </State>
        <State name="Logo mark">
          <Logo show="mark" />
        </State>
      </Row>
    </Panel>
  );
}
