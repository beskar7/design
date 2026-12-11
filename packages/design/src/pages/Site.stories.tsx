import type { Meta, StoryObj } from "@storybook/react-vite";
import { Cpu, HardDrive, Power, ShieldCheck } from "lucide-react";
import {
  Button,
  FeatureCell,
  FeatureGrid,
  Hero,
  SiteFooter,
  SiteHeader,
  SiteSection,
  Terminal,
  ThemeToggle,
} from "../index.ts";

const meta = {
  title: "Pages/Site",
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: "The project site's homepage, composed only of the package's components.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const Homepage: Story = {
  render: () => (
    <div className="bg-bg">
      <SiteHeader
        links={[
          { label: "Docs", href: "#" },
          { label: "Examples", href: "#" },
          { label: "Releases", href: "#" },
        ]}
        githubHref="https://github.com/beskar7/beskar7"
        themeToggle={<ThemeToggle compact />}
        actions={<Button size="sm">Get started</Button>}
      />
      <Hero
        overline="Cluster API · bare metal"
        title="Bare-metal hosts, provisioned like any other machine."
        lead="Beskar7 is a Cluster API infrastructure provider. It powers hosts through Redfish, boots them over iPXE, inspects the hardware and writes a digest-pinned image to disk."
        actions={
          <>
            <Button size="lg">Get started</Button>
            <Button size="lg" variant="secondary">
              Read the docs
            </Button>
          </>
        }
        visual={
          <Terminal
            title="capi-system"
            lines={[
              "$ kubectl apply -f bmh-r12-04.yaml",
              "physicalhost.infrastructure.cluster.x-k8s.io/bmh-r12-04 created",
              "$ kubectl get physicalhosts -n capi-system",
              "NAME         STATE       ZONE",
              "bmh-r12-04   Available   rack-b",
            ]}
          />
        }
      />
      <SiteSection overline="How it works" title="From power-on to Ready">
        <FeatureGrid>
          <FeatureCell icon={<Power aria-hidden />} title="Redfish">
            Power and one-time boot through the host's BMC, with its CA bundle verified.
          </FeatureCell>
          <FeatureCell icon={<Cpu aria-hidden />} title="Inspect">
            The inspector boots over iPXE and reports CPUs, memory, disks and NICs.
          </FeatureCell>
          <FeatureCell icon={<HardDrive aria-hidden />} title="Write">
            A digest-pinned whole-disk image is written to the target disk.
          </FeatureCell>
          <FeatureCell icon={<ShieldCheck aria-hidden />} title="Conform">
            Pause, owner references, failure domains and provider IDs as Cluster API expects.
          </FeatureCell>
        </FeatureGrid>
      </SiteSection>
      <SiteFooter
        tagline="A Cluster API infrastructure provider for bare-metal hosts."
        columns={[
          {
            title: "Project",
            links: [
              { label: "GitHub", href: "https://github.com/beskar7/beskar7" },
              { label: "Releases", href: "https://github.com/beskar7/beskar7/releases" },
            ],
          },
          { title: "Design", links: [{ label: "Design system", href: "https://beskar7.github.io/design/" }] },
        ]}
        legal="Apache-2.0"
      />
    </div>
  ),
};
