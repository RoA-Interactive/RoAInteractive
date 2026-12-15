export type PrivacyPolicySection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const privacyPolicySections: PrivacyPolicySection[] = [
  {
    title: "1. Who this notice is for",
    paragraphs: [
      "This draft describes privacy topics for the RoA Interactive website and Move Your Butt. The legal entity that will publish the game has not yet been confirmed; that information must be added before this notice is published as final.",
    ],
  },
  {
    title: "2. Information we collect",
    paragraphs: [
      "The information handled by the released game has not been verified for this draft. Before launch, review the game, its backend, platform services, and every integrated SDK, then list each data category actually collected and the point at which it is collected.",
      "Check, where applicable, for account or device identifiers, gameplay and multiplayer data, chat or voice data, diagnostics, crash reports, analytics, advertising identifiers, and purchase-related data. These are review prompts, not claims that Move Your Butt collects them.",
    ],
  },
  {
    title: "3. Information we do not collect",
    paragraphs: [
      "This draft makes no claim that RoA Interactive or Move Your Butt does not collect personal information. Only add a non-collection statement after the game and all services have been audited to support it.",
    ],
  },
  {
    title: "4. How information is used",
    paragraphs: [
      "Before publication, describe the specific purposes for each verified category of information, such as providing a feature, maintaining multiplayer sessions, responding to support requests, protecting the service, or meeting a legal obligation. Remove any purpose that does not apply.",
    ],
  },
  {
    title: "5. Third-party services",
    paragraphs: [
      "List the third-party providers actually integrated into the released game or website and link to their privacy notices. Do not list a provider merely because it is common in games.",
    ],
    bullets: [
      "Verify whether Unity Gaming Services or another game-service provider is used.",
      "Verify authentication, multiplayer, voice or text chat, analytics, crash reporting, advertising, and payment integrations.",
      "Identify the relevant storefronts and platform providers, and explain which data they handle under their own privacy notices.",
    ],
  },
  {
    title: "6. Multiplayer and online features",
    paragraphs: [
      "Before launch, explain what information is visible to other players, whether the game supports text or voice communications, how players can report or block others, and how any related information is moderated and retained. Update this section to match the shipped features.",
    ],
  },
  {
    title: "7. Sharing and disclosure",
    paragraphs: [
      "Identify the service providers that process information for the game, the purposes for which they do so, and any other recipients. Describe any disclosures required by law only after the applicable process has been confirmed.",
    ],
  },
  {
    title: "8. Data retention",
    paragraphs: [
      "Set and publish a retention period for each category of information the game actually handles. Explain how information is deleted or de-identified when it is no longer needed, subject to applicable requirements.",
    ],
  },
  {
    title: "9. Data security",
    paragraphs: [
      "Describe the safeguards that are actually in place to protect information. No system can be described as completely secure; avoid guarantees and claims that have not been verified.",
    ],
  },
  {
    title: "10. Children’s privacy",
    paragraphs: [
      "Confirm the game’s intended age audience, the age-related requirements that apply in each release region, and any steps used to address them. Do not claim compliance with a children’s privacy law until the game and its services have been reviewed against that law.",
    ],
  },
  {
    title: "11. International data transfers",
    paragraphs: [
      "If a provider stores or processes information in another country, identify the relevant locations and describe the transfer safeguards that apply. If no cross-border processing occurs, verify that before making that statement.",
    ],
  },
  {
    title: "12. Privacy rights and choices",
    paragraphs: [
      "Explain the privacy rights and choices available to players in the regions where the game is offered, how to make a request, and how requests will be verified and handled. The applicable rights depend on location and processing activities.",
    ],
  },
  {
    title: "13. Changes to this notice",
    paragraphs: [
      "When this notice changes, update the date shown above and describe material changes through an appropriate game or website channel. Confirm whether players need additional notice or choices for a particular change.",
    ],
  },
  {
    title: "14. Contact",
    paragraphs: [
      "Before publication, add the confirmed legal publisher name and a monitored privacy contact address. The contact details configured for the website appear below when supplied.",
    ],
  },
];
