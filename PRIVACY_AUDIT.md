# Move Your Butt Privacy Audit

## Production integrations identified

| Service | Purpose | Information processed | External transmission | Storage | Identifier classification | Production build |
|---|---|---|---|---|---|---|
| Unity Authentication | Anonymous account sign-in and player identity | Unity Player ID, authentication/session tokens, player name | Yes | Unity account/session records; persistence managed by Unity | Pseudonymous | Enabled |
| Unity Cloud Save | Public player-name lookup and profile search | Public `playerName` value, Player ID | Yes | Unity Cloud Save | Pseudonymous/public profile data | Enabled |
| Unity Friends | Friend requests and relationships | Unity Player IDs and relationship metadata | Yes | Unity Friends service | Pseudonymous | Enabled |
| Vivox | Voice and text communication | Unity Player ID, display name, channel/room name, participant state, voice audio, text messages, network/technical data | Yes | Provider-controlled transient/session records; no verified server-side recording configuration | Pseudonymous and communication content | Enabled |
| Photon Fusion 2 / Photon Cloud | Shared multiplayer matchmaking and gameplay networking | Unity Player ID, display name, room/session name, lobby/team/slot data, gameplay state, IP/network/connection metadata | Yes | Real-time sessions; no custom match-history store identified | Pseudonymous plus network/technical data | Enabled |
| Unity Analytics / crash SDK | None identified | No integration implementation found | No verified transmission | None identified | N/A | Not enabled in inspected project |
| Advertising SDK | None identified | No integration implementation found | No verified transmission | None identified | N/A | Not enabled |
| In-app purchase SDK | None identified | No integration implementation found | No verified transmission | None identified | N/A | Not enabled |

## Verification notes

- The package manifest includes Authentication 3.7.3, Cloud Save 3.4.1, Friends 1.2.0, and Vivox 16.9.0.
- The game signs in anonymously at startup and does not call an identity-provider linking API.
- Cloud Save stores the display name with public write access and allows public player-ID reads for player lookup.
- Vivox joins a `TextAndAudio` group channel named after the Fusion room/session.
- Vivox source code does not enable a separate recording/transcription API.
- Photon configuration uses name-server matchmaking and Shared mode. Lobby statistics are disabled, no fixed region is configured, and no empty-room TTL is set.
- No account deletion API or Settings → Delete Account implementation was found in the inspected Unity source.
- No fixed third-party deletion or retention timeframe was verified.
- The Google Play target audience declaration and intended age rating are not present in the Unity project and must be confirmed in Play Console.
