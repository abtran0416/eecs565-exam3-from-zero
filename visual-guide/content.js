window.EECS565 = {
  sources: {
    announcement: { name: "Dec 2 instructor announcement", url: "https://canvas.ku.edu/courses/201896/discussion_topics/959708" },
    firewalls: { name: "L17 · firewalls", url: "https://canvas.ku.edu/courses/201896/modules/items/5082131" },
    recording6: { name: "L15 Part 6 · attack comparison at 18:22", url: "https://mediahub.ku.edu/media/t/1_4q03hatj" },
    schedule: { name: "Canvas course schedule", url: "https://canvas.ku.edu/courses/201896/modules/items/4826689" },
    reading: { name: "Canvas readings", url: "https://canvas.ku.edu/courses/201896/modules/items/4826690" },
    db: { name: "L14 · database security", url: "https://canvas.ku.edu/courses/201896/modules/items/5036097" },
    net: { name: "L15 · network attacks", url: "https://canvas.ku.edu/courses/201896/modules/items/5055062" },
    controls: { name: "L16 · network controls", url: "https://canvas.ku.edu/courses/201896/modules/items/5077484" },
    recording: { name: "L15 · instructor recording", url: "https://canvas.ku.edu/courses/201896/modules/items/5055063" },
    quiz7: { name: "Canvas practice quiz 7", url: "https://canvas.ku.edu/courses/201896/assignments/1473862" },
    quiz8: { name: "Canvas practice quiz 8", url: "https://canvas.ku.edu/courses/201896/assignments/1520062" },
    review1: { name: "Exam 1 review", url: "https://canvas.ku.edu/courses/201896/modules/items/4968838" },
    review2: { name: "Exam 2 review", url: "https://canvas.ku.edu/courses/201896/modules/items/5032891" },
  },
  plan: [
    ["Follow one library lookup", 20, "See what a browser, a network, and a database do by following one question.", "#lesson/foundations/one-lookup"],
    ["Read a record and a permission", 20, "See where a row and column meet. Then check who is allowed to read or change the record.", "#lesson/database/first-table"],
    ["Compare two totals", 20, "Count the carts first. Add the number of books next. Then see what one missing row tells you.", "#lesson/disclosure/count-or-total"],
    ["Follow a permission change", 25, "Cross out one grant and check whether another path still gives the same access.", "#lesson/database/permission-paths"],
    ["Read network labels and compare attacks", 35, "See where a message goes on its first stop and at its destination. For each attack, name the weakness, the capability, and what breaks.", "#lesson/identity/read-the-route"],
    ["Follow TCP messages and outages", 30, "See who sends each message. Then learn what happens when a server runs out of places to keep unfinished connections.", "#lesson/delivery/messages-in-order"],
    ["See what encryption protects", 25, "Trace where the words are readable. Then compare temporary and long-term keys.", "#lesson/secure/readable-message"],
    ["Open a protected packet", 20, "Find the visible delivery label before deciding which parts IPsec protects.", "#lesson/channels/what-is-inside"],
    ["Firewall rules and state", 40, "Find the firewall on the trip. Move a deny rule up and trace the same packet again.", "#lesson/firewalls/where-rules-act"],
    ["Canvas practice and mixed recall", 75, "Finish the professor’s Quizzes 7 and 8 by Dec 3 at 11:59 p.m. Central. Explain each mistake and retry using the original questions here.", "#practice"],
    ["Timed mock", 50, "Answer fresh questions without lesson hints, then review the reasoning behind each miss.", "#practice/mock"],
    ["Correct and retry", 45, "Find the exact clue you overlooked and explain the idea using a different example.", "#practice/retry"],
    ["Study-sheet recap", 25, "Find a cue in ten seconds. Close the sheet and draw one model from memory.", "#sheet"]
  ],
  lessons: [
    {
      id: "foundations", topic: "start", title: "Follow one request", subtitle: "Start with a familiar action: check where a library book is.",
      purpose: "Start with something you already know how to do. When the website gives you an answer, you can trace where it came from and spot what could go wrong.",
      time: 14, label: "From zero", pages: "L15 pp. 2–5 · L14 pp. 3–9", source: ["net", "db"],
      vocab: [
        ["Client", "The program asking for something. Your browser is a client."],
        ["Server", "The program answering. It can ask a database for records."],
        ["Protocol", "Shared rules for what messages mean and what should happen next."],
        ["Request and query", "A request is a question a client sends to a server. A query is the question the server sends to the database."],
        ["Packet", "One piece of a network message. It has labels and a carried part called the payload."],
        ["Confidentiality", "Keep information from people who should never see it."],
        ["Integrity", "Keep information accurate and prevent unauthorized changes."],
        ["Availability", "Let authorized people use the system when they need it."],
        ["Authenticity", "The source is really who or what it claims to be. Authentication is the check that helps establish this."],
        ["Authentication", "Check who a person or system is. Authorization comes next: what may that identity do?"]
      ],
      visual: { title: "Where the request goes", hint: "Read the words above each connecting line. They tell you what travels.", steps: [
        { name: "Ask", nodes: [["Browser","Find book 42","active"],["App","Receives questions"],["Database","Stores book records"]], edges: ["request","query"], explain: "You ask through the app. Your browser does not need direct access to the database." },
        { name: "Look up", nodes: [["Browser","Waits for reply"],["App","Checks permission","active"],["Database","Finds a matching row","active"]], edges: ["request accepted","lookup"], explain: "The app chooses an allowed question. A database returns the record matching the book number." },
        { name: "Return", nodes: [["Database","Shelf A3"],["App","Formats the answer"],["Browser","Shows shelf A3","good"]], edges: ["record","reply"], explain: "A readable answer arrives. Accuracy is integrity, being reachable is availability, and a private record staying private is confidentiality." }
      ] },
      examples: [
        ["Someone reads a private loan record", "Confidentiality breaks. The record may still be accurate."],
        ["The wrong shelf number appears", "Integrity breaks. Availability can be fine while the answer is wrong."],
        ["The catalog won't load during finals", "Availability breaks. The stored data could still be private and correct."]
      ],
      trap: "A correct username and password identify a user. They never imply permission to see every table.",
      check: { prompt: "A worker signs in successfully, but the app refuses to show member phone numbers. Which step worked, and which step limited access?", answer: "Authentication worked because the worker proved who they were. Authorization limited what the worker could view." }
    },
    {
      id: "database", topic: "db", title: "Give the right access", subtitle: "Build a tiny database from scratch, then decide who can read or change it.",
      purpose: "A library stores one record for each book. Some staff need to read a record, while others need to change it. Learn how to tell those powers apart.",
      time: 22, label: "Database security", pages: "L14 pp. 3–28", source: ["db", "quiz8"],
      vocab: [
        ["Database and DBMS", "The database is the records. A database management system is the software that stores them and controls access."],
        ["Table, row, column", "A table groups records. A row is one record. A column is one property shared by the records."],
        ["Primary key", "A value such as BookID that uniquely identifies a row and cannot be missing."],
        ["Foreign key", "A link to a row in a related table. When the field has a value, the rule can require that the value match a real row."],
        ["SQL", "Structured Query Language. SELECT reads; INSERT adds; UPDATE changes; DELETE removes; UNION combines compatible query results."],
        ["Physical, logical and element integrity", "Physical integrity keeps stored data intact. Logical integrity keeps rules and relationships consistent. Element integrity keeps each individual value valid and correct."],
        ["Transaction", "A group of changes treated as one unit. For a change across systems, two-phase commit asks each system if it is ready, then tells them all to save the change or all to cancel it."],
        ["Subject, object, permission", "Who asks (person or app), what they ask to use (table, row or column), and what action is allowed (read or modify)."],
        ["DAC", "Discretionary access control. An owner or authorized grantor can give a particular permission to someone else."],
        ["View", "A saved query shown as a table. It can expose selected rows or columns when users have access to the view and not the underlying table."],
        ["RBAC", "Role-based access control. Give permissions to roles such as Clerk, then assign users to the roles."],
        ["User assignment (UA) and permission assignment (PA)", "UA links a person to a role. PA links an allowed action to a role. Think “Maya is a Clerk” and “Clerk can read Books.”"],
        ["Separation of duties", "Split sensitive powers across different people, such as requesting and approving a refund."],
        ["Role constraints", "Rules can forbid holding or activating two roles together, cap the number of users in a role (cardinality), or require an existing role first (prerequisite)."],
        ["Role session", "A user can activate a subset of assigned roles for the current session. Assignment answers what they may activate; activation answers what they are using now."]
      ],
      visual: { title: "Hand out one permission", hint: "Follow each grant. The ability to use a permission and the ability to pass it on are different.", steps: [
        { name: "Create an owner", nodes: [["Owner","Owns Books","active"],["Riley","No permission"],["Casey","No permission"]], edges: ["no grant","no grant"], explain: "The Books owner chooses who may read data. Reading and editing are separate permissions." },
        { name: "Allow delegation", nodes: [["Owner","Has authority"],["Riley","May read and re-grant","active"],["Casey","No permission"]], edges: ["read + grant option","no grant"], explain: "Grant option lets Riley pass this same permission along. A read-only grant without that option lets Riley read but stops here." },
        { name: "Pass on read", nodes: [["Owner","Owns Books"],["Riley","May grant read"],["Casey","May read","good"]], edges: ["delegated read","read only"], explain: "Casey can read through Riley's grant, but cannot pass it on. A role can give everyone in the same job a shared permission bundle instead." },
        { name: "Revoke the grant", nodes: [["Owner","Revokes Riley","active"],["Riley","Grant removed","warn"],["Casey","Depends on Riley","warn"]], edges: ["revoke","may cascade"], explain: "A cascading revoke removes grants that depend on the revoked authority. An independent valid grant can preserve Casey's access. Restrict can reject the revoke if dependent grants exist." }
      ] },
      table: { caption: "A Books table and a safe lookup", columns: ["BookID", "Title", "Shelf"], rows: [["42", "Pocket Atlas", "A3"], ["57", "Rain Stories", "B1"]], footer: "SELECT Shelf FROM Books WHERE BookID = 42 → A3. SELECT chooses the column. FROM names the table. WHERE chooses rows." },
      examples: [
        ["An ID is reused", "Entity integrity fails: two rows should never share the same primary key. A missing referenced BookID is a referential-integrity problem."],
        ["Clerks should see shelf numbers only", "Expose those fields through a view and give Clerk users access to it. A read grant on the entire underlying table would bypass this restriction."],
        ["A lead inherits Clerk rights", "Role hierarchy gives a senior role the junior role's permissions. Constrain roles so the same person cannot both request and approve a sensitive change."],
        ["Two clerks move the same book at once", "A lock can make one update wait until the other finishes. A recovery log records changes that help the system restore a consistent state after a crash."],
        ["One of two systems is unready to save a shared change", "In two-phase commit, each system first says whether it is ready. If one says no at that step, both cancel so the change does not appear on only one side."]
      ],
      trap: "A view controls the view's output. RBAC controls who gets capabilities. They can work together.",
      check: { prompt: "Luca can read BookLoans through the Clerk role. Can Luca automatically grant it to a friend? Which tool would show only the date column?", answer: "No. A permission to read is distinct from grant authority. A view can show only the date column if underlying-table access is restricted." }
    },
    {
      id: "disclosure", topic: "db", title: "Catch what statistics reveal", subtitle: "See how a result can reveal more than the question directly asks.",
      purpose: "A group answer can reveal a private value. Start by learning what gets counted, then see how changing one row changes the total.",
      time: 18, label: "Database security", pages: "L14 pp. 29–46", source: ["db", "quiz8"],
      vocab: [
        ["Disclosure", "Protected information becomes known."],
        ["Sensitive data", "Information that needs protection by itself, in a particular context, or when joined with other facts."],
        ["Aggregate", "A group result like count, sum, or average."],
        ["Inference", "Deducing a hidden fact using available information."],
        ["Direct disclosure", "A response identifies a person or tiny group and returns their sensitive information."],
        ["Indirect disclosure", "The hidden answer can be inferred from results or outside facts."],
        ["Tracker", "The lecture's term for using overlapping groups to get around a simple group-size rule."],
        ["Suppression, tracking, disguise", "Withhold too-specific results, remember overlapping requests, or release carefully less exact results."]
      ],
      visual: { title: "An aggregate can still give something away", hint: "Notice whose value remains unknown, then ask what the group answer tells you.", steps: [
        { name: "Set the scene", nodes: [["Game club","3 players"],["Result","Everyone voted yes","active"],["Sam","Known member"]], edges: ["group of 3","membership known"], explain: "The vote record for Sam is hidden. The displayed result is a group statistic." },
        { name: "Read the leak", nodes: [["Known fact","Sam is in this group"],["Group answer","All votes were yes","warn"],["Hidden fact","Sam voted yes","warn"]], edges: ["combine clues","deduce one vote"], explain: "No row was displayed. The group result, combined with membership, determines one person's answer." },
        { name: "Change the release", nodes: [["Publisher","Checks group and overlap","active"],["Report","Broader groups or ranges","good"],["Reader","Less exact detail"]], edges: ["apply a release rule","publish"], explain: "Releasing only fixed large groups, tracking overlap, or using well-designed noise can reduce disclosure. Each choice trades detail, cost, or precision." }
      ] },
      examples: [
        ["One person, one result", "Returning their individual medical tag is direct disclosure. Hiding tiny results is suppression."],
        ["Two overlapping results are both allowed", "Combining answers can isolate hidden information. Track past requests and overlap, or restrict results to pre-defined groups."],
        ["The reported figure is a range", "This disguises exact information. It sacrifices precision, and overlapping releases can still reveal more than intended."],
        ["A report gives a clue without an exact number", "A range gives bounds. A 'no' can rule out a sensitive possibility. Knowing that a private record exists can be sensitive by itself. A very likely answer can also disclose something."],
        ["Use fixed groups before publishing", "Partitioning puts each record into one non-overlapping group and releases whole-group results. It limits what slices a reader can choose. Suppressing too much also makes useful analysis harder."]
      ],
      trap: "Large groups alone do not guarantee privacy. Exact results, overlap and outside facts still matter.",
      check: { prompt: "A class report says every member of Team Blue submitted the form. You know Mina is on Team Blue. What did the report reveal and which kind of disclosure is it?", answer: "It revealed that Mina submitted. It's indirect disclosure by inference because the individual result was never displayed." }
    },
    {
      id: "identity", topic: "network", title: "Read the network’s labels", subtitle: "Tell apart a name, a delivery address, a local label, and a service door.",
      purpose: "Most confusing network attack names make sense once you see which field or trust decision is wrong.",
      time: 21, label: "Network attacks", pages: "L15 pp. 2–11, 17–21, 31–33 · Part 6 at 18:22", source: ["net", "recording", "recording6", "quiz7"],
      vocab: [
        ["MAC address", "Media Access Control address. It labels a device's network interface on the local link so the next frame can reach it."],
        ["IP address", "An address routers use to move packets between networks."],
        ["Port", "A number that identifies which service or connection on a host a transport message belongs to."],
        ["Frame and datagram", "A frame is the piece sent over one local link. UDP (User Datagram Protocol) carries individual messages called datagrams without promising they arrive or arrive in order."],
        ["ARP", "Address Resolution Protocol. On an IPv4 local link it maps a known next-hop IPv4 address to the neighbor's link address."],
        ["DNS resolver, authority and cache", "The Domain Name System looks up names such as library.example. A resolver looks up a name for your device. An authoritative server holds the official records for a domain. A cache saves earlier answers for reuse."],
        ["DHCP", "Dynamic Host Configuration Protocol. It supplies network settings such as an IP address, gateway and DNS server. The basic exchange is discover, offer, request, acknowledge."],
        ["ICMP", "Internet Control Message Protocol. It reports network conditions and can carry routing advice. A redirect says to use a different next hop."],
        ["Spoofing", "Making a message appear to come from a different device, address or service."],
        ["On-path", "Able to observe or intervene along the message path. Off-path means lacking that normal visibility."]
      ],
      visual: { title: "From library.example to a frame", hint: "Each step answers a different question. Read which label appears in each box.", steps: [
        { name: "Translate the name", nodes: [["Browser","library.example","active"],["DNS resolver","Looks up the name"],["Result","Server's IP","good"]], edges: ["ask for a record","answer or cached result"], explain: "The DNS answer supplies the destination IP. A cache keeps a recent answer so the resolver can reply faster." },
        { name: "Choose a next hop", nodes: [["Laptop","Knows target server IP"],["Local gateway","Next hop","active"],["Remote server","Final IP destination"]], edges: ["choose local route","route onward"], explain: "For a remote server, the laptop sends the local frame to its gateway. The remote server's IP is still the packet's destination." },
        { name: "Find its local label", nodes: [["Laptop","Knows gateway IP","active"],["ARP","Asks about local mapping"],["Gateway","Local MAC","good"]], edges: ["who has this IP?","reply with MAC"], explain: "ARP finds the gateway's link address. At the next network hop, the outer link labels can change. ARP never looks up an internet domain name." },
        { name: "Deliver to a service", nodes: [["Local frame","Next-hop MAC"],["IP packet","Remote destination"],["Transport","Service port","active"]], edges: ["carries","carries"], explain: "Think of nested envelopes: the outside local label gets to the neighbor. The IP label gets across networks. The port identifies the service on the host." }
      ] },
      table: { caption: "Which piece of information is wrong?", columns: ["Clue", "Concept", "What changed"], rows: [["Local IP points to the wrong MAC", "ARP spoofing", "Local mapping"], ["Sender IP is falsely claimed", "IP spoofing", "Source field"], ["A resolver keeps a wrong name record", "DNS cache poisoning", "Stored name answer"], ["New devices receive the wrong gateway", "Rogue DHCP", "Assigned network settings"], ["A fake message suggests a new next hop", "ICMP redirect abuse", "Routing decision"]] },
      examples: [
        ["Traffic is read quietly", "That observer is passive. Modifying or redirecting it is active interference. A man-in-the-middle sits between parties and may relay or alter what they see."],
        ["A laptop joins a new network", "It first needs its own settings from DHCP. DNS can then look up the destination's name. ARP finds the link address of the laptop's next hop. These are three different questions."],
        ["No saved answer for library.example", "Your device asks its recursive resolver to find the answer. That resolver can follow referrals to a server responsible for the domain, return its answer, and save it for later."],
        ["A name returns the wrong address", "A forged DNS response is DNS spoofing. If the resolver saves it and gives it to later clients, it is cache poisoning."],
        ["Each client gets a bad DNS server at setup", "The first moment where trust failed is DHCP. Bad DNS behavior can follow from those bad settings."]
      ],
      trap: "A source IP is a field in a packet. It is never proof of a person's identity.",
      check: { prompt: "Your laptop already knows a remote server's IP. The laptop's next frame goes to the gateway. Which address does ARP look up, and why?", answer: "ARP looks up the local gateway's MAC using the gateway's IPv4 address. The gateway is the next link neighbor even though the remote server is the IP destination." }
    },
    {
      id: "delivery", topic: "network", title: "Trace TCP and service outages", subtitle: "Count three ordinary messages, then figure out what stops a service from working.",
      purpose: "TCP establishes shared connection state. An availability problem often starts when a resource such as bandwidth, a queue, or processing time runs out.",
      time: 23, label: "Network attacks", pages: "L15 pp. 12–16, 22–31 · Part 6 at 18:22", source: ["net", "recording6", "quiz7"],
      vocab: [
        ["TCP", "Transmission Control Protocol. It gives two endpoints an ordered, reliable stream of bytes."],
        ["SYN", "Short for synchronize. It announces a starting number for one side's byte stream. A flag is a small label that tells TCP what the message is for."],
        ["ACK", "An acknowledgment. Its number means the next sequence number the receiver expects."],
        ["Sequence number", "The label for a position in the stream. A SYN consumes one number even without data."],
        ["Half-open", "In the lecture’s SYN-flood example, the handshake has started and the server is still waiting for the final ACK."],
        ["FIN and RST", "FIN closes one direction of a TCP conversation normally. RST resets it abruptly. An unexpected accepted reset can interrupt availability."],
        ["DoS and DDoS", "Denial of service prevents normal use. Distributed DoS uses multiple contributing sources."],
        ["Reflection", "An intermediary sends a reply toward the affected party. The direction of the response is the clue."],
        ["Amplification", "More data comes back than went out. One reply can be larger, or several ordinary replies can add up to more traffic."],
        ["Reflector and botnet", "A reflector is a separate server whose replies go toward the affected service. A botnet is a group of devices taken over and controlled together. Reflectors can be ordinary servers."],
        ["Session hijacking", "Abusing an established connection's state to impersonate one side or change its data. In the lecture, TCP spoofing is impersonation while starting a new connection."]
      ],
      visual: { title: "The three-way handshake", hint: "Follow SYN, SYN + ACK, ACK. The acknowledgment number belongs to the other side’s stream.", steps: [
        { name: "SYN", nodes: [["Client","Start seq 40","active"],["Message","SYN, seq 40","active"],["Server","Learns client start"]], edges: ["sends","receives"], explain: "The client proposes 40. Its SYN uses that number, so the next number the server expects from the client is 41." },
        { name: "SYN + ACK", nodes: [["Server","Start seq 90","active"],["Message","SYN + ACK · seq 90 · ack 41","active"],["Client","Learns both starts"]], edges: ["sends","receives"], explain: "The server starts its own stream at 90 and acknowledges the client's SYN with 41." },
        { name: "ACK", nodes: [["Client","Next seq 41"],["Message","ACK · seq 41 · ack 91","active"],["Server","Connection established","good"]], edges: ["sends","receives"], explain: "The client expects 91 next from the server. A plain ACK consumes no sequence position. The connection is ready for normal data." },
        { name: "See the bottleneck", nodes: [["New attempts","Many wait"],["Server queue","Pending handshakes fill it","warn"],["Real client","Cannot get through"]], edges: ["uses pending state","normal traffic squeezed"], explain: "A SYN flood targets pending connection state. A huge volume can also clog bandwidth. This is an availability problem even when all records stay accurate." }
      ] },
      table: { caption: "Name the failure from the evidence", columns: ["What you see", "Term", "Defense idea"], rows: [["Existing connection accepts injected data", "TCP data injection", "Use authenticated encryption to detect changes to protected content"], ["An existing connection accepts a forged reset", "TCP RST injection", "Check resets at the TCP layer"], ["One or more sources overwhelm a service", "DoS", "Resource limits and monitoring"], ["Many sources contribute", "DDoS", "Capacity and coordinated upstream protection"], ["Replies arrive from intermediaries", "Reflection", "Reject invalid source claims upstream"], ["Reply volume exceeds request volume", "Amplification", "Reduce unnecessary large unauthenticated responses"]] },
      examples: [
        ["A normal SYN uses 12", "The peer acknowledges 13. If the peer sends its own SYN at 70, the final ACK acknowledges 71."],
        ["Unexpected data appears mid-session", "This is about an existing session. Contrast it with impersonating a host at connection setup, a reset that ends an existing connection, or a flood that consumes resources."],
        ["A network link has no room for regular traffic", "The scarce resource is bandwidth: how much data the link can carry per second. Protecting the server's waiting queue cannot clear a full link."],
        ["A malformed message causes old software to crash", "That is a denial of service from a handling flaw, not a volume requirement. The lecture's historical Ping of Death illustrates this category."]
      ],
      trap: "Encryption protects content and integrity when properly authenticated. It does not make bandwidth or server queues unlimited.",
      check: { prompt: "A client starts TCP with sequence 7. The server starts with sequence 20. What does each response acknowledge, and what fails if the last message never arrives?", answer: "The server acknowledges 8. The client acknowledges 21. If the last message does not arrive, the server can remain in pending handshake state until it times out." }
    },
    {
      id: "secure", topic: "controls", title: "See where encryption ends", subtitle: "Compare two routes using the same message, then open up the TLS handshake.",
      purpose: "The same words can be protected on one hop or across an entire application connection. The endpoint decides where they can be read.",
      time: 24, label: "Network controls", pages: "L16 pp. 2–10 · forward secrecy on pp. 6–8", source: ["controls", "quiz7"],
      vocab: [
        ["Plaintext and ciphertext", "Readable content and its scrambled, encrypted form."],
        ["Link encryption", "Protects traffic on one local hop. An intermediate endpoint may read it before the next hop."],
        ["End-to-end encryption", "Protects content between the chosen endpoints. A network hop in the middle cannot read it if it is outside those endpoints."],
        ["Replay resistance", "Stops an old protected message from being treated as a fresh new one. Freshness checks and protocol-specific limits matter."],
        ["TLS", "Transport Layer Security. HTTPS normally uses it to protect browser traffic to the endpoint that decrypts that connection. The usual HTTPS port is 443."],
        ["Handshake", "The opening messages. In an ordinary TLS connection, they agree on settings, establish secret keys and verify the server."],
        ["DH, DHE and key shares", "Diffie–Hellman (DH) lets two peers use public pieces called key shares and their own private pieces to work out the same secret. In ephemeral DH (DHE), those private pieces are temporary."],
        ["Certificate and PKI", "A certificate is a signed link between a server name and a public key. Public key infrastructure (PKI) lets the browser check the certificate through issuers it trusts, as well as checking the name, dates and rules."],
        ["Private-key proof", "In CertificateVerify, the server signs the handshake messages exchanged so far with its private key. The browser can check the proof using the public key from the certificate."],
        ["Finished and MAC", "Each peer sends a check based on the handshake messages and a secret key. Here MAC means message authentication code, which is different from a network interface's MAC address."],
        ["Forward secrecy", "If a long-term identity key leaks later, properly established past sessions still stay private as long as their temporary secrets were kept safe and discarded."],
        ["Record and traffic key", "A TLS record is a piece of protected traffic. A traffic key is the secret used to protect records. Ordinary TLS 1.3 uses separate keys for handshake traffic and application traffic."],
        ["Authenticated encryption", "A way to hide the record's contents and detect changes to them using a secret key."]
      ],
      visual: { title: "Who can read the same message?", hint: "Each colored box has a text label. Trace where the word readable appears.", steps: [
        { name: "One link", nodes: [["Your laptop","Message is readable"],["Wi-Fi access point","Link ends here","warn"],["Remote app","Different protection boundary"]], edges: ["Wi-Fi encryption","another link"], explain: "Wi-Fi encryption protects the radio hop. The access point terminates that hop. Any separate application encryption still applies to the data inside it." },
        { name: "Across the connection", nodes: [["Browser","Encrypts before sending","active"],["Network hops","See ciphertext"],["TLS endpoint","Decrypts here","good"]], edges: ["protected data","same protected data"], explain: "When HTTPS is working normally, the content stays encrypted until the TLS endpoint. Routing information, traffic size and timing may still be visible." },
        { name: "Start TLS", nodes: [["Browser","Hello + public share","active"],["TLS server","Hello + public share","active"],["Both","Work out secret keys"]], edges: ["agree on settings","compute secret"], explain: "Each side sends a public piece and keeps its private piece. Both can work out the same secret. They still need a separate check that the server is the right one." },
        { name: "Verify identity", nodes: [["Certificate","Links name to a key"],["Server signature","Proves use of private key","active"],["Browser","Checks both","good"]], edges: ["check name and trust","check this handshake"], explain: "First check the certificate. Then verify the server's signature for this handshake. The Finished checks confirm the handshake messages using keys from this connection. Separate traffic keys protect the application data." }
      ] },
      examples: [
        ["A café Wi-Fi link is protected", "Wi-Fi layer protection reaches the access point. HTTPS travels inside it and can protect the content to the website."],
        ["A valid certificate names a different store", "The browser should reject it for this hostname. A trusted signature alone cannot bind the key to the name you requested."],
        ["A server sends a copy of a real certificate", "A certificate is public. The server still needs to prove it controls the private key for this connection."],
        ["A correct server receives a flood of traffic", "TLS cannot keep an overloaded server available. TLS also leaves network routing and DNS to other protocols, and the data becomes readable wherever the TLS connection ends."]
      ],
      trap: "Encryption to the wrong person can be strong encryption. You still need to verify who is on the other end.",
      check: { prompt: "A desktop browser gets redirected to the wrong server by a bad name answer. The wrong server cannot prove control of a valid key for the requested name. Where does HTTPS stop this mistake?", answer: "At TLS server authentication. The browser checks the name and trust chain and verifies possession of the corresponding private key before trusting the connection." }
    },
    {
      id: "channels", topic: "controls", title: "Choose TLS, SSH or IPsec", subtitle: "Start with what you need to protect, then choose the right endpoints.",
      purpose: "These tools protect different traffic. A remote shell, a website, and all selected traffic between offices need different boundaries.",
      time: 22, label: "Network controls", pages: "L16 pp. 11–21 · IPsec packet layouts on pp. 17–19", source: ["controls", "quiz7"],
      vocab: [
        ["SSH", "Secure Shell. A protected channel for remote login, commands and related tasks. It commonly uses port 22."],
        ["Host key", "The server's public identity key. The client checks it using a trusted record, a certificate, or an already verified fingerprint."],
        ["TOFU", "Trust on first use. An SSH client may remember the first host key it accepts. The first visit is the weak point unless you check it independently."],
        ["User authentication", "After the client verifies the host, the server checks the claimed user identity. A password or proof that the user holds a private key can do this. The system still decides what the account may do."],
        ["VPN", "A virtual private network. A protected tunnel across an untrusted network can carry selected traffic between endpoints."],
        ["IPsec", "Internet Protocol Security. It protects selected IP traffic. A policy decides which traffic needs which protection."],
        ["IKE and security association (SA)", "Internet Key Exchange (IKE) helps authenticate the two ends and set up keys. A security association (SA) records agreed keys and protection settings for one direction of traffic."],
        ["AH", "Authentication Header. Gives integrity and origin authentication for protected portions. It provides no encryption."],
        ["ESP", "Encapsulating Security Payload. Can protect confidentiality and, with the chosen configuration, integrity and origin authentication."],
        ["Transport vs tunnel", "Transport leaves the original IP header available for routing. Tunnel wraps the whole original packet inside a packet with a new routing header. The choice of AH or ESP determines what protection is applied."]
      ],
      visual: { title: "The right tool for each connection", hint: "Look at each end of the protected boundary. That's the quickest way to choose.", steps: [
        { name: "Website", nodes: [["Browser","Application client","active"],["TLS","Protected application data","good"],["Web server","TLS endpoint"]], edges: ["starts TLS","website connection"], explain: "Use TLS for a website. The browser verifies the TLS server. Most sites use separate application login for the user." },
        { name: "Remote login", nodes: [["Admin's laptop","SSH client"],["SSH","Protected commands","good"],["Lab host","SSH server","active"]], edges: ["verify the host","authenticate the user"], explain: "Ask two questions in order: is this the expected host, and is this person allowed to log in? Host key trust and user authentication are separate." },
        { name: "IP transport", nodes: [["Original IP header","Still visible for routing"],["IPsec protection","Acts on carried content","active"],["Original carried content","Protected as configured","good"]], edges: ["outer routing","payload boundary"], explain: "Transport commonly protects host-to-host traffic. With ESP, the transport header and data can be encrypted, while routers still have the original IP header." },
        { name: "IP tunnel", nodes: [["New outer IP header","Routes between endpoints"],["IPsec protection","Tunnel boundary","active"],["Entire original packet","Original header inside","good"]], edges: ["gateway route","encapsulated"], explain: "Tunnel mode puts the old packet inside a new one. It is common between VPN gateways. The new outer header stays available to route the tunnel." }
      ] },
      table: { caption: "More than one protection can apply", columns: ["Protect this", "Use", "Boundary"], rows: [["Application connection", "TLS", "Browser or app to TLS server"], ["Remote command session", "SSH", "SSH client to SSH server"], ["Selected IP traffic", "IPsec", "Host or gateway to peer"], ["Local Wi-Fi radio hop", "WPA2 or WPA3", "Device to nearby access point"], ["DNS records", "DNSSEC", "Authenticity and integrity of signed DNS data"], ["Application traffic over UDP", "QUIC with TLS 1.3", "Client to QUIC endpoint"]] },
      examples: [
        ["Laptop sees an SSH host key change", "Check the new key fingerprint, a short way to recognize the key, through a trusted channel before accepting it. An authorized key change can produce the same warning."],
        ["A user switches from Telnet to SSH", "Telnet is an older way to sign in remotely. Ordinary Telnet sends login information and commands in readable form. SSH protects those messages in transit. It still needs strong login credentials, and network delays or outages can interrupt it."],
        ["Offices need one protected path for selected IP traffic", "A site-to-site VPN can use IPsec tunnel mode. Routing sees the outer gateway addresses; with encryption, the old packet is protected inside."],
        ["The policy asks for privacy from observers", "AH alone cannot provide confidentiality. An appropriately configured ESP security association can encrypt protected data."],
        ["Different checks happen on the same connection", "WPA protects the local Wi-Fi link. DNSSEC checks that signed DNS answers are genuine and unchanged. QUIC uses TLS 1.3 for authentication and keys, then protects its own traffic over UDP."]
      ],
      trap: "A VPN protects traffic within its tunnel. The data can leave the tunnel at its endpoint and still need a separate protection.",
      check: { prompt: "Two office gateways must protect the original sender and destination headers from observers between them. Which IPsec mode and what kind of protection are appropriate?", answer: "IPsec tunnel mode, with ESP encryption configured. The whole original packet goes inside a protected new packet, while the new outer header can still be routed." }
    },
    {
      id: "firewalls", topic: "firewalls", title: "Decide if a packet gets through", subtitle: "A library lets staff open secure websites. Follow one request to see which firewall rule makes the decision.",
      purpose: "A firewall checks traffic at a boundary. Lecture 17 gives you a packet, a rule table, and a change in rule order to reason through.",
      time: 26, label: "Firewalls", pages: "L17 pp. 2–21 · first match pp. 4–8 · connection state pp. 9–15", source: ["firewalls", "reading", "schedule"],
      vocab: [
        ["Firewall", "A control that applies a traffic policy between networks or on a host."],
        ["Rule", "A test plus an action. It can match the source, destination, protocol, port or direction and then allow or deny the packet."],
        ["First match", "In the lecture’s ordered rule table, read from the top and stop at the first row that fits."],
        ["Default deny", "A catch-all rule that blocks traffic unless some earlier rule allows it."],
        ["Port", "A number for a transport endpoint. TCP destination port 443 is the secure web port in this example."],
        ["Stateless filter", "Looks at the packet and the rules. Its decision does not use a record of earlier packets."],
        ["Stateful filter", "Can also use a record of known connections. A policy may use this record to allow expected replies."],
        ["NAT", "Network address translation. It rewrites an address and may also rewrite a port. Translation and traffic policy are separate jobs."],
        ["DMZ", "A separate zone for systems such as public web servers. A firewall can limit traffic between that zone and the private network."],
        ["Proxy", "A service between two endpoints. A circuit-level proxy relays a connection. An application proxy can interpret the app’s messages."]
      ],
      visual: { title: "Put a firewall between the office and the internet", hint: "Read the packet labels first. The firewall will compare those labels with its rules.", steps: [
        { name: "Read the packet", nodes: [["Library laptop","Inside the library network","active"],["Request","TCP · destination port 443"],["Web server","Outside the library"]], edges: ["source","destination"], explain: "The packet says who it came from and where it is going. The course uses these labels to decide what traffic may pass." },
        { name: "Read the rule", nodes: [["Firewall","Checks the ordered table","active"],["Matching rule","Allows staff web traffic","good"],["Web server","Receives the request"]], edges: ["first rule that fits","allowed"], explain: "When a row matches, its action decides the result. In this case the matching row lets the request continue." },
        { name: "Change the order", nodes: [["Same request","Still TCP port 443"],["Catch-all deny","Matches first","warn"],["Later allow","Never reaches this row"]], edges: ["matches every packet","stops here"], explain: "The packet stayed the same. Moving a broad deny higher can stop it before the narrower allow gets a turn." }
      ] },
      examples: [
        ["The only allow row requires destination port 443", "A request for port 22 skips that row. If it reaches the catch-all deny without another match, it is blocked."],
        ["An expected reply arrives for a known connection", "A stateful rule can allow that reply if it fits the saved connection. A stateless policy would need a rule that matches the reply’s own fields."],
        ["Staff laptops need a private zone and customers need a public site", "Put the public site in its own zone and keep access from that zone to the staff network narrow."],
        ["A gateway changes an address on a packet", "That is address translation. A separate filtering decision determines whether the packet is allowed."]
      ],
      trap: "A later narrow allow cannot rescue a packet when an earlier rule already matched. Trace the table in the order shown.",
      check: { prompt: "A first row allows staff web traffic. The next row denies all traffic. What changes if you put the deny row first?", answer: "The catch-all deny matches staff web traffic too. The firewall stops there and never reaches the allow rule." }
    },
    {
      id: "extras", topic: "extra", title: "See how network controls work together", subtitle: "Read this after the four lecture decks.",
      purpose: "The assigned reading includes intrusion detection and prevention. Lecture 17 shows why a network needs several layers of control.",
      time: 12, label: "Supplemental", pages: "L17 pp. 19–21 · assigned reading §6.8", source: ["firewalls", "reading"],
      vocab: [
        ["Segmentation", "Split a network into zones and control which traffic can cross between them."],
        ["Defense in depth", "Use several protections so that one failure does not expose everything."],
        ["Intrusion detection", "Watch for signs that something suspicious is happening."],
        ["Lateral movement", "Moving from one system to another after the first system has been compromised."]
      ],
      visual: { title: "Limit what a problem can reach", hint: "Follow the route from the public service to the staff systems.", steps: [
        { name: "See the boundary", nodes: [["Public site","Can receive visitor traffic"],["Filter","Checks traffic between zones","active"],["Staff network","Allows only selected traffic"]], edges: ["separate zone","narrow access"], explain: "A public service can be reachable while a separate policy limits how it connects to staff systems." },
        { name: "Watch for trouble", nodes: [["Traffic that passes","Can still be harmful"],["Application proxy","Can inspect selected messages","active"],["Staff systems","Need their own controls"]], edges: ["look at the content","multiple layers"], explain: "Traffic that a packet policy allows can still require inspection and protections at the destination." }
      ] },
      examples: [["A public server is compromised", "Separating the server’s network from staff systems limits which other systems it can try to reach."], ["An application request passes packet filtering", "An application-level security check can examine what the request is trying to do."]],
      trap: "An allowed network path still gives you a reason to protect the application and the data at its endpoint.",
      check: { prompt: "Why place the public web server and the staff database in different zones?", answer: "The organization can allow the public service while tightly limiting which connections reach the staff database." }
    }
  ]
};
