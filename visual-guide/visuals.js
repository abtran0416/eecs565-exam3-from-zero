"use strict";

window.examVisuals = (() => {
  const standardRules = [
    ["Allow", "Inbound TCP to the library website on port 443", "Outside to library"],
    ["Allow", "Outbound TCP from a staff laptop to port 443", "Library to outside"],
    ["Deny", "Any other packet", "Either direction"]
  ];
  const movedDeny = [standardRules[0], standardRules[2], standardRules[1]];
  const totalsCarts = ["Cart A", "Cart B", "Cart C", "Cart D", "Cart E"];

  const bookColumns = ["Book ID", "Title", "Shelf"];
  const bookRecords = [["42", "Pocket Atlas", "A3"], ["57", "Rain Stories", "B1"], ["68", "Night Map", "C2"]];
  const bookLookup = [
    ["phone", "Your phone", "The browser is the program you use."],
    ["network", "Network", "Connected devices carry messages."],
    ["server", "Library server", "The server computer runs the library program that answers."],
    ["database", "Book records", "The database stores the list of books."]
  ];
  const deliveryRoute = [
    ["phone", "Your phone", "Starts with a name, library.example."],
    ["network", "Nearby router", "Receives the message for the first hop."],
    ["server", "Library server", "The final destination runs a web service."]
  ];

  const boards = [
    {
      lesson: "foundations", id: "one-lookup", starter: true, title: "Follow one library lookup",
      intro: "You want to know where a book is. Follow one question from your phone to the place that stores the answer.",
      scenes: [
        { name: "Ask for book 42", kind: "path", nodes: bookLookup, active: 0, labels: ["Question", "Carry the question", "Look up a record"], focus: "You type: Where is book 42?", explain: "Your browser is the client. A client is a program that asks another program to do something. The message it sends is a request." },
        { name: "Send the question", kind: "path", nodes: bookLookup, active: 1, labels: ["Question", "Carry the question", "Look up a record"], focus: "The network moves the request.", explain: "A network is a set of connected devices. The information travels in pieces called packets. Each packet carries information about where it should go." },
        { name: "Find the answer", kind: "path", nodes: bookLookup, active: 3, labels: ["Question", "Carry the question", "Look up a record"], focus: "Book 42 is on shelf A3.", explain: "The library’s program asks the database a question called a query. The database is the organized collection of records. It looks up book 42 and sends the result back to the program." },
        { name: "Get the reply", kind: "path", nodes: bookLookup, active: 0, labels: ["Reply", "Carry the reply", "Return the record"], backward: true, focus: "Your browser displays: Shelf A3.", explain: "The library program sends a reply to your browser. If everyone can see a private record, privacy fails. If the displayed shelf is wrong, accuracy fails. If the page won’t load, availability fails." }
      ],
      check: ["Where did the shelf number come from before it appeared on your phone?", "From the library’s stored book record. The library program looked it up and sent a reply to your browser."]
    },
    {
      lesson: "database", id: "first-table", starter: true, title: "Read a table before you touch the rules",
      intro: "This is an original Books table. Find the book, find the kind of fact you want, then read the box where they meet.",
      scenes: [
        { name: "One book is a row", kind: "record", headers: bookColumns, rows: bookRecords, row: 0, focus: "One row = one book’s record", explain: "The first line of data is one row. The row holds three facts about book 42: its number, title, and shelf." },
        { name: "One kind of fact is a column", kind: "record", headers: bookColumns, rows: bookRecords, column: 2, focus: "One column = the same fact for each book", explain: "The Shelf column lists a shelf for every book. A column runs down the table, while a row runs across it." },
        { name: "Read the box where they meet", kind: "record", headers: bookColumns, rows: bookRecords, row: 0, column: 2, focus: "One cell = A3", explain: "Find the row for book 42. Move across to Shelf. The box is called a cell and its value is A3. A permission is a rule about who can read or change something like this." }
      ],
      check: ["Which cell gives the shelf for book 57?", "Find the second row, then go across to Shelf. The value is B1."]
    },
    {
      lesson: "disclosure", id: "count-or-total", starter: true, title: "Count the rows, then add the values",
      intro: "This small training table shows how many books each cart holds. Count asks how many carts. Total asks how many books.",
      scenes: [
        { name: "Count the carts", kind: "record", headers: ["Cart", "Books on cart"], rows: [["Red", "2"], ["Blue", "3"], ["Green", "4"]], column: 0, focus: "Count the records: 1 + 1 + 1 = 3 carts", explain: "Each highlighted row stands for one cart. Counting gives every row a value of one, so there are three carts." },
        { name: "Add up the books", kind: "record", headers: ["Cart", "Books on cart"], rows: [["Red", "2"], ["Blue", "3"], ["Green", "4"]], column: 1, focus: "Add the values: 2 + 3 + 4 = 9 books", explain: "Now you add the numbers inside the Books column. A sum is that total. A count and a sum are both summaries about a group, called aggregates." },
        { name: "Remove the green cart", kind: "record", headers: ["Cart", "Books on cart"], rows: [["Red", "2"], ["Blue", "3"], ["Green", "Left out"]], row: 2, focus: "Old total 9 · new total 5 · difference 4", explain: "The red and blue carts stay. The green cart is the only row that changes, so the four missing books belonged to it. Learning a hidden value from clues is called inference." }
      ],
      check: ["The teacher asks how many carts there are. Which number answers that in the original table?", "3 carts. A count is the number of rows. The 9 is the number of books across those rows."]
    },
    {
      lesson: "identity", id: "read-the-route", starter: true, title: "Read the two destinations on one trip",
      intro: "Your phone is trying to reach a library website on another network. The message needs a final destination and a next stop.",
      scenes: [
        { name: "Start with the website name", kind: "path", nodes: deliveryRoute, active: 0, labels: ["First hop", "Forward toward the library"], focus: "Example name lookup: library.example → 203.0.113.20", explain: "A name is easy for people to read. A name lookup, called DNS, can give your phone the number used to reach the website. That number is an IP address." },
        { name: "Find the first stop", kind: "path", nodes: deliveryRoute, active: 1, labels: ["Local label", "Forward toward the library"], focus: "Local label: nearby router · final IP: library server", explain: "A router passes messages between networks. On this first connection the phone needs the router’s local delivery label, called a MAC address. The library’s IP address is still the final destination." },
        { name: "Reach the right service", kind: "path", nodes: deliveryRoute, active: 2, labels: ["First hop", "Forward toward the library"], focus: "Website’s address + service number (port 443)", explain: "A computer can run several services. A port is a number used to reach the right one. TCP is a set of rules for making a connection. Here port 443 names the secure web service." }
      ],
      check: ["Does the phone need the distant server’s local MAC address for its first hop?", "It needs the nearby router’s local label for this hop. The destination IP still names the distant server."]
    },
    {
      lesson: "delivery", id: "messages-in-order", starter: true, title: "See why a connection takes three messages",
      intro: "A phone and a library server are about to talk. TCP is the rule set they can use to start a connection and deliver pieces in order.",
      scenes: [
        { name: "Phone asks to start", kind: "sequence", client: "Phone", lines: [["right", "SYN", "I’d like to start."]], shown: 1, explain: "SYN is the label on the opening message. At this point only one end has spoken." },
        { name: "Server acknowledges", kind: "sequence", client: "Phone", lines: [["right", "SYN", "I’d like to start."], ["left", "SYN + ACK", "I heard you. Let’s start from my side too."]], shown: 2, explain: "ACK is short for acknowledgment. It tells the other end what arrived. The server still waits for the final reply." },
        { name: "Phone confirms", kind: "sequence", client: "Phone", lines: [["right", "SYN", "I’d like to start."], ["left", "SYN + ACK", "I heard you. Let’s start from my side too."], ["right", "ACK", "I heard you too."]], shown: 3, explain: "Both ends have confirmed the start. In the next picture you can give each side its own numbers. This first picture only tracks who sent each message." }
      ],
      check: ["Why might a server still be waiting after message two?", "It has replied to the opening request and has yet to receive the phone’s final acknowledgment."]
    },
    {
      lesson: "secure", id: "readable-message", starter: true, title: "Trace when a message stops being readable",
      intro: "The phone sends the words “Renew book 42.” Look at where the original words can be read.",
      scenes: [
        { name: "Before protection", kind: "path", nodes: [["phone","Sender","Can read: Renew book 42"],["network","Outside the sender","Can read: Renew book 42"],["server","Receiver","Can read: Renew book 42"]], active: 1, labels: ["Send", "Forward"], focus: "Readable data is called plaintext.", explain: "Anyone who can see an unprotected copy can read the words. Sharing a network does not by itself give a message privacy." },
        { name: "While crossing the network", kind: "path", nodes: [["phone","Sender","Encrypts the words with a key"],["network","In transit","Sees encrypted data"],["server","Receiver","Uses the right key to recover the words"]], active: 1, labels: ["Encrypt", "Forward and decrypt"], focus: "Encrypted data is called ciphertext.", explain: "Encryption changes readable data into a protected form. A key is information the program uses to protect or recover the message. This picture assumes the endpoints have agreed on the right keys." },
        { name: "Check who’s at the other end", kind: "path", nodes: [["phone","Browser","Asks for the library site"],["network","Protected path","Uses agreed keys"],["server","Library site","Provides evidence of its identity"]], active: 2, labels: ["Connect", "Check the server"], focus: "Checking who answered is authentication.", explain: "Protecting the words and checking who can receive them are two jobs. A browser also has to verify that the website is the one it asked for." }
      ],
      check: ["A message is encrypted. Does encryption alone tell the sender who is on the other end?", "No. The sender also needs a way to check the other end’s identity."]
    },
    {
      lesson: "channels", id: "what-is-inside", starter: true, title: "Pause and read the packet’s parts",
      intro: "A packet is a piece of a message with delivery information. Point to the label a router needs before looking at protection.",
      scenes: [
        { name: "Find the routing label", kind: "layers", outer: "Original IP header", outerNote: "Visible · where the packet is going", inside: "Transport header and message", insideNote: "Carries the service information and data", protected: false, explain: "Header means information that travels with the data. A router reads the IP header to forward the packet. The carried part is called the payload." },
        { name: "Protect the carried part", kind: "layers", outer: "Original IP header", outerNote: "Still visible for routing", inside: "Transport header and message", insideNote: "Protected with encryption in this ESP example", protected: true, explain: "In encrypted ESP transport mode, protection wraps the carried parts. The original routing label stays outside so the network can still use it." },
        { name: "Protect the whole original packet", kind: "layers", outer: "New outer IP header", outerNote: "Visible · routes between the tunnel endpoints", inside: "Original IP header + transport header + message", insideNote: "The original packet is inside the protected tunnel", protected: true, explain: "Tunnel mode adds a new routing label. With ESP encryption, the old label and message are protected together inside." }
      ],
      check: ["Which address label can an outside router read in the last picture?", "The new outer IP header. It tells that router where to send the tunnel packet."]
    },
    {
      lesson: "firewalls", id: "where-rules-act", starter: true, title: "Put the firewall on the trip",
      intro: "The library lets staff reach secure websites. First see where the firewall sits, then learn to read its rule list.",
      scenes: [
        { name: "See what reaches the firewall", kind: "path", nodes: [["phone", "Staff laptop", "Inside the library network"],["firewall", "Firewall", "Checks the traffic rules"],["server", "Website", "Outside the library network"]], active: 1, labels: ["Packet arrives", "May pass"], focus: "The packet carries a destination and a service number.", explain: "A firewall makes an allow-or-deny decision at a boundary. The source says where the packet came from. The destination says where it is going. The destination port is the service number." },
        { name: "Read the decision", kind: "path", nodes: [["phone","Same packet","Has address and service labels"],["firewall","Rule list","Finds the first row that fits"],["server","Outside service","Receives traffic that is allowed"]], active: 1, labels: ["Read the labels", "Use the row’s action"], focus: "First match means stop at the first row that fits.", explain: "Each row has a test and an action. A row that doesn’t fit sends you to the next row. Once a row fits, use its action and stop." }
      ],
      check: ["Which device makes the allow-or-deny decision in this picture?", "The firewall between the staff laptop and the outside website."]
    },
    {
      lesson: "foundations", id: "which-goal", title: "One library, four security problems",
      intro: "Choose what happened. Watch which part of the same library visit changes.",
      scenes: [
        { name: "Someone sees a private record", kind: "cards", items: [["Correct record", "The due date is right.", "good"], ["Visible to the wrong person", "A stranger reads the loan.", "warn"], ["Site reachable", "The site loads.", "good"]], explain: "Confidentiality means keeping a record private. The leak can happen even if the record is right and the site works." },
        { name: "The due date changes", kind: "cards", items: [["Expected date", "Friday", "good"], ["Displayed date", "Monday", "warn"], ["Site reachable", "The site still loads.", "good"]], explain: "Integrity means the record stays correct. The changed date is the clue." },
        { name: "The site won’t load", kind: "cards", items: [["Library member", "Tries to open the catalog."], ["App", "Cannot answer.", "warn"], ["Stored records", "May still be correct and private."]], explain: "Availability means the service works when people need it. An outage alone does not tell you that data was changed or leaked." },
        { name: "The app asks who you are", kind: "cards", items: [["Sign in", "Prove who you are.", "good"], ["Open loan history", "Check which records you may view."], ["Other member’s records", "Access denied.", "warn"]], explain: "Authentication verifies identity. Authorization checks which actions that identity may take." }
      ],
      check: ["A schedule is still online, but somebody changed the room without permission. Which goal broke?", "Integrity. The schedule can still load while showing the wrong room."]
    },
    {
      lesson: "database", id: "view-cutout", title: "See exactly what a database view shows",
      intro: "A database view saves a question. Change the question to see which pieces are shown to the reader.",
      scenes: [
        { name: "Whole table", kind: "table", headings: ["Title", "Shelf", "Borrower"], rows: [["Pocket Atlas", "A3", "Riley"], ["Rain Stories", "B1", "Casey"]], explain: "One row is one book record. One column is a kind of fact. An account that can read the whole table can read borrower names." },
        { name: "Two columns only", kind: "table", headings: ["Title", "Shelf", "Borrower"], rows: [["Pocket Atlas", "A3", ""], ["Rain Stories", "B1", ""]], explain: "The view shows title and shelf for both books. The borrower column is outside the view. The user also needs to lack access to the underlying full table." },
        { name: "One row only", kind: "table", headings: ["Title", "Shelf", "Borrower"], rows: [["Pocket Atlas", "A3", "Riley"], ["", "", ""]], explain: "A different view can filter rows. Here only Riley’s record matches the rule. The second book is still stored in the database." }
      ],
      check: ["A clerk should see every book’s title but zero borrower names. Do you filter rows or columns?", "Columns. Keep the title column and leave the borrower column out of the view."]
    },
    {
      lesson: "database", id: "permission-paths", title: "Follow two paths to the same permission",
      intro: "Casey gets permission to read Catalog in two independent ways. Remove one path and check what Casey can still do.",
      scenes: [
        { name: "Two paths", kind: "cards", items: [["Direct grant", "Owner allows Casey to read.", "good"], ["Through Clerk", "Casey’s role also permits reading.", "good"], ["Casey", "Can read Catalog.", "good"]], explain: "A grant gives one permission. A role groups permissions so people doing the same job can share them." },
        { name: "Direct grant removed", kind: "cards", items: [["Direct grant", "Removed by the owner.", "warn"], ["Through Clerk", "Independent role permission remains.", "good"], ["Casey", "Can still read Catalog.", "good"]], explain: "Revoking one grant removes that path. The separate role can still supply the same permission." },
        { name: "Both paths removed", kind: "cards", items: [["Direct grant", "Removed.", "warn"], ["Through Clerk", "No longer has read permission.", "warn"], ["Casey", "Cannot read Catalog.", "warn"]], explain: "Check all valid paths. After both are gone, this example has no remaining source of permission." }
      ],
      check: ["Does permission to read automatically let Casey give the same permission to a friend?", "No. The grant option is the separate authority to pass a permission to someone else."]
    },
    {
      lesson: "disclosure", id: "anonymous-tallies", title: "An anonymous total can still tell you one vote",
      intro: "Alex is one of eight people in a club. The votes have no names attached.",
      scenes: [
        { name: "8 of 8 said yes", kind: "votes", yes: 8, total: 8, reveal: "Alex said yes", explain: "If everyone voted yes and Alex belongs to that group, Alex must have voted yes too. That is inference: learning a hidden fact from clues." },
        { name: "7 of 8 said yes", kind: "votes", yes: 7, total: 8, reveal: "Alex’s answer is unknown", explain: "One person voted no, but the total does not say who. Alex could have voted either way." }
      ],
      check: ["An exact report says everyone on a known team passed. Why can a privacy concern remain even when no names are printed?", "Knowing that a person belongs to the group lets you infer that person passed."]
    },
    {
      lesson: "identity", id: "hop-labels", title: "Watch the local label change at a router",
      intro: "A laptop sends a request to the library server on another network. Read the two address labels separately.",
      scenes: [
        { name: "Laptop to first router", kind: "packets", segments: [["Link label", "Send this frame to the first router’s MAC.", "route"], ["IP label", "Destination: library server.", "inside"], ["Carried data", "The request."]], explain: "The outer label gets the message to the next device. The destination IP says where it is ultimately going." },
        { name: "First router to next router", kind: "packets", segments: [["New link label", "Send this frame to the next router’s MAC.", "route"], ["IP label", "Destination: same library server.", "inside"], ["Carried data", "The same request."]], explain: "The first router puts the packet into a new frame for the next link. In this example the destination IP stays the same." }
      ],
      check: ["For the first hop, does ARP find the remote server’s MAC or the first router’s MAC?", "The first router’s MAC. ARP resolves the local next-hop address in this example."]
    },
    {
      lesson: "delivery", id: "tcp-lanes", title: "Trace the three TCP messages",
      intro: "Track two number lines, one for the laptop and one for the server. An ACK reports what number the sender of that ACK expects next.",
      scenes: [
        { name: "1. Laptop starts", kind: "sequence", lines: [["right", "SYN", "Laptop starts at 40"], ["left", "SYN + ACK", "Server starts at 90 and expects 41"], ["right", "ACK", "Laptop expects 91"]], shown: 1, explain: "SYN begins a connection. The laptop uses number 40 for its SYN, so its next number is 41." },
        { name: "2. Server replies", kind: "sequence", lines: [["right", "SYN", "Laptop starts at 40"], ["left", "SYN + ACK", "Server starts at 90 and expects 41"], ["right", "ACK", "Laptop expects 91"]], shown: 2, explain: "The server replies with its own start number, 90. Its ACK of 41 belongs to the laptop’s number line." },
        { name: "3. Laptop confirms", kind: "sequence", lines: [["right", "SYN", "Laptop starts at 40"], ["left", "SYN + ACK", "Server starts at 90 and expects 41"], ["right", "ACK", "Laptop expects 91"]], shown: 3, explain: "The laptop’s ACK of 91 belongs to the server’s number line. Each SYN uses one number. The empty final ACK does not use one." }
      ],
      check: ["If the server’s SYN starts at 8, what number does the laptop acknowledge?", "9. The SYN used 8, so 9 is the next number the laptop expects from the server."]
    },
    {
      lesson: "delivery", id: "waiting-room", title: "See a full waiting room",
      intro: "This pretend server has four spaces for connections that have started and are waiting for the last handshake message.",
      scenes: [
        { name: "Room available", kind: "slots", occupied: 2, total: 4, explain: "Two attempts are waiting. A new visitor can still start. When a connection finishes its handshake, it leaves this waiting room." },
        { name: "No space left", kind: "slots", occupied: 4, total: 4, explain: "Four unfinished attempts fill the model waiting room. A real visitor can be delayed or turned away. A SYN flood targets this pending connection state." }
      ],
      check: ["If the internet link itself is fully jammed, does making this waiting room bigger fix the link?", "No. A full link is a bandwidth problem. A full pending queue is a server-state problem."]
    },
    {
      lesson: "secure", id: "where-readable", title: "Mark where the message can be read",
      intro: "The same message goes from a laptop through a Wi-Fi access point to a web service.",
      scenes: [
        { name: "Wi-Fi protection only", kind: "cards", items: [["Laptop", "Message inside the Wi-Fi protection.", "good"], ["Wi-Fi access point", "That protection ends here.", "warn"], ["Beyond the access point", "The Wi-Fi protection no longer applies."]], explain: "Link encryption protects one hop. Separate protection would be needed to hide content past that hop." },
        { name: "HTTPS inside Wi-Fi", kind: "cards", items: [["Laptop", "Browser puts the message inside TLS.", "good"], ["Wi-Fi access point", "Sees TLS ciphertext."], ["TLS endpoint", "Makes the text readable.", "good"]], explain: "The Wi-Fi layer can end while the message inside is still encrypted. TLS then ends wherever the application connection terminates." }
      ],
      check: ["Which place can read the HTTPS content again?", "The TLS endpoint. Intermediate forwarding devices only see protected content when they are outside that connection."]
    },
    {
      lesson: "secure", id: "two-tls-checks", title: "A certificate and a fresh proof do two jobs",
      intro: "You ask for library.example. The browser needs two kinds of evidence about the web server.",
      scenes: [
        { name: "Wrong name", kind: "cards", items: [["Certificate names", "shop.example", "warn"], ["Server proves", "It owns the key from that certificate.", "good"], ["Browser decision", "Reject. You asked for library.example.", "warn"]], explain: "The proof may be real and still be for the wrong identity. The certificate name must match the name you requested." },
        { name: "Missing proof", kind: "cards", items: [["Certificate names", "library.example and has a trusted issuer.", "good"], ["Server proves", "No valid fresh proof of the matching private key.", "warn"], ["Browser decision", "Reject. A copy of the certificate is public.", "warn"]], explain: "Checking the certificate connects a name to a public key. The second check shows that this server has the matching private key." },
        { name: "Both checks pass", kind: "cards", items: [["Certificate names", "library.example and has a trusted issuer.", "good"], ["Server proves", "Signs this handshake with the matching key.", "good"], ["Browser decision", "Identity verified, after the other handshake checks pass.", "good"]], explain: "The browser checks the name, who signed the certificate, time and policy. It also checks the fresh proof from the server." }
      ],
      check: ["Why can’t a server authenticate just by copying a real certificate from the web?", "The certificate is public. The server still has to prove it has the private key paired with the certificate’s public key."]
    },
    {
      lesson: "channels", id: "packet-in-a-tunnel", title: "Find the old IP header inside the tunnel",
      intro: "Look for the routing label the internet can still see. Assume ESP encryption is enabled.",
      scenes: [
        { name: "Transport mode", kind: "packets", segments: [["Original IP header", "Visible for routing.", "route"], ["Protected carried part", "TCP header and app data.", "inside"]], explain: "Transport mode commonly connects hosts. The original IP routing envelope stays outside the encrypted part." },
        { name: "Tunnel mode", kind: "packets", segments: [["New outer IP header", "Visible for routing between tunnel endpoints.", "route"], ["Protected original packet", "Original IP header, TCP header and app data.", "inside"]], explain: "Tunnel mode wraps the whole original packet in a new packet. With ESP encryption on, the old IP header is protected inside." }
      ],
      check: ["Which label do outside routers use to deliver an ESP tunnel packet?", "The new outer IP header. They do not need to open the protected original packet."]
    },
    {
      lesson: "disclosure", id: "overlapping-totals", title: "See which row disappeared",
      intro: "Original worked example · A library publishes totals for reading carts. Its rule releases totals for groups of 3–6 carts. The number of books on any one cart is private.",
      scenes: [
        { name: "See the first total", kind: "aggregate", included: [0, 1, 2, 3, 4], total: 29, caption: "5 carts · allowed", explain: "Each colored card is one row of the records. All five carts are included, so the system publishes a total of 29 books." },
        { name: "See the second total", kind: "aggregate", included: [0, 1, 2, 3], total: 21, caption: "4 carts · allowed", explain: "Cart E is the only card missing. The other four carts have 21 books together. Both groups pass the size rule." },
        { name: "Check what changed", kind: "aggregate", included: [0, 1, 2, 3], total: 21, caption: "29 − 21 = 8 books on Cart E", reveal: true, explain: "The same four carts count toward both totals. Only Cart E changes between them, so the difference reveals its count. Checking the two releases together would catch what the group-size rule missed." }
      ],
      check: ["Two published totals differ by two carts. What does subtracting the totals establish?", "It gives the combined count of the two missing carts. More information would be needed to determine either count on its own."]
    },
    {
      lesson: "identity", id: "attack-clues", title: "Read an incident in three columns",
      intro: "Original examples · The professor’s Lecture 15 recording asks what weakness is used, what the attacker needs to be able to do, and what breaks.",
      scenes: [
        { name: "Someone can only watch", kind: "cards", items: [["Weakness", "A message on the path is readable."], ["Capability", "Someone can observe the message."], ["Impact", "Confidentiality is lost.", "warn"]], explain: "The clue is observation alone. This is passive, and the service may still work normally." },
        { name: "A local label changes", kind: "cards", items: [["Weakness", "A local address mapping was accepted without verification."], ["Capability", "Someone on the link can influence that mapping."], ["Impact", "The next local hop changes.", "warn"]], explain: "The link address decides where the nearby frame goes. A changed local label can interfere with delivery even when the remote IP address is unchanged." },
        { name: "A name resolves differently", kind: "cards", items: [["Weakness", "A name lookup returns an incorrect answer."], ["Capability", "Someone influences the result the client trusts."], ["Impact", "The browser tries the wrong IP address.", "warn"]], explain: "Name resolution and server identity are separate checks. With normal certificate validation, an unexpected server still needs a valid proof for the requested name." },
        { name: "A service can’t keep up", kind: "cards", items: [["Weakness", "A service needs a limited resource."], ["Capability", "Too much traffic or work reaches the service."], ["Impact", "Legitimate users are delayed or blocked.", "warn"]], explain: "This is an availability problem. Encryption can protect content even while the service is overloaded." }
      ],
      check: ["A name lookup gives the wrong address and a browser rejects the certificate. Which step failed, and which protection worked?", "The destination lookup went wrong. TLS server authentication worked when the browser rejected the identity it could not verify."]
    },
    {
      lesson: "delivery", id: "reply-direction-size", title: "Look separately at who replies and how much",
      intro: "Original traffic sketches · Draw the direction first. Compare sizes second.",
      scenes: [
        { name: "A reply arrives via a third party", kind: "cards", items: [["Request", "One small message"], ["Intermediary", "A third party sent the reply."], ["Affected service", "Receives the reply.", "warn"]], explain: "Reflection describes the reply’s path through a third party. That fact by itself gives no size comparison." },
        { name: "The total reply traffic grows", kind: "cards", items: [["Request volume", "2 units"], ["Total reply volume", "10 units", "warn"], ["Compare", "10 ÷ 2 = 5 times"]], explain: "Amplification describes increased total reply traffic. A larger reply or many replies can raise the total." }
      ],
      check: ["You know a reply came from an intermediary. What else do you need to determine whether there was amplification?", "Measure or compare the total request and response volumes. An intermediary tells you about direction, while the volumes determine amplification."]
    },
    {
      lesson: "secure", id: "forward-secrecy", title: "Can a leaked key open yesterday’s conversation?",
      intro: "Original comparison · Imagine someone saves encrypted traffic today and later gets the server’s long-term private key. Keep the recording fixed and compare how the session keys were made.",
      scenes: [
        { name: "Older RSA key exchange", kind: "cards", items: [["Yesterday", "Captured encrypted key-exchange and data messages."], ["Today", "The long-term RSA private key leaks.", "warn"], ["Result", "Past session key material can be recovered from that recording.", "warn"]], explain: "In this older RSA key exchange, the same long-term private key can unlock recorded key-exchange material. A certificate using an RSA signing key can still be used with a different key exchange." },
        { name: "Temporary Diffie–Hellman keys", kind: "cards", items: [["Yesterday", "New temporary keys establish the session secret."], ["Today", "The long-term signing key leaks.", "warn"], ["Result", "The key alone cannot open yesterday’s session.", "good"]], explain: "Forward secrecy protects earlier sessions against a later leak of the long-term key, assuming those sessions used fresh temporary keys and the temporary secrets were discarded." }
      ],
      check: ["Which piece must be freshly made for each session in the second picture?", "The temporary key material for the session. The long-term key can still authenticate the server."]
    },
    {
      lesson: "firewalls", id: "rule-order", title: "Follow the packet down the rule table",
      intro: "Original worked example based on L17 pp. 6–7. Keep the request the same and move the catch-all deny.",
      scenes: [
        { name: "Check rule 1", kind: "rules", rows: standardRules, active: 0, status: "Skip", explain: "Rule 1 allows an incoming request to the library website. The staff laptop is sending out. The packet skips rule 1." },
        { name: "Reach the allow", kind: "rules", rows: standardRules, active: 1, status: "Allow · stop here", explain: "Rule 2 matches the direction, source and secure web port. Allow the packet and stop scanning." },
        { name: "Move the deny up", kind: "rules", rows: movedDeny, active: 0, status: "Skip", explain: "The packet still skips rule 1. Only the order of the lower two rules changed." },
        { name: "Reach the deny", kind: "rules", rows: movedDeny, active: 1, status: "Deny · stop here", explain: "The catch-all matches at rule 2. The staff-traffic allow is now below it, so it is never checked." }
      ],
      check: ["The same firewall has only a rule for destination port 443 and a default deny. Where does a packet to port 25 stop?", "It skips the port 443 rule and stops at the default deny."]
    },
    {
      lesson: "firewalls", id: "saved-connection", title: "Watch the firewall remember a connection",
      intro: "Original example based on L17 pp. 9–11, 15. A library laptop starts an allowed connection. Its firewall policy allows replies that fit a known connection.",
      scenes: [
        { name: "Start an allowed connection", kind: "cards", items: [["Laptop", "Starts a permitted connection."], ["Firewall’s record", "Saves the connection endpoints.", "good"], ["Return policy", "Allows replies that fit the saved entry."]], explain: "State means the firewall has a record of what happened earlier. The reply will be checked against that record." },
        { name: "The expected reply arrives", kind: "cards", items: [["Incoming packet", "Matches the saved connection."], ["Firewall’s record", "Found an entry.", "good"], ["Decision", "This rule permits the expected reply.", "good"]], explain: "The packet fields plus a saved match support the allow decision." },
        { name: "There is no matching record", kind: "cards", items: [["Incoming packet", "Shows up without a known connection."], ["Firewall’s record", "No matching entry.", "warn"], ["Decision", "The established-connection rule does not allow it.", "warn"]], explain: "A stateless firewall would base the decision on the packet and its policy. This stateful policy can use earlier traffic as an extra clue." }
      ],
      check: ["In a stateless policy, what information must a reply rule use?", "The reply packet’s own fields, such as addresses, ports and flags, along with the rule. The decision cannot use a saved connection record."]
    }
  ];

  function cards({ items }, esc) {
    return `<div class="lab-cards">${items.map(([heading, detail, tone = "neutral"]) => `
      <div class="lab-card" data-tone="${tone}"><strong>${esc(heading)}</strong><p>${esc(detail)}</p></div>`).join("")}</div>`;
  }

  function table({ headings, rows }, esc) {
    return `<div class="lab-table">
      <table><thead><tr>${headings.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map((row) => `<tr>${row.map((v) => v
        ? `<td>${esc(v)}</td>` : '<td class="lab-removed">Hidden</td>').join("")}</tr>`).join("")}</tbody></table></div>`;
  }

  function votes({ yes, total, reveal }, esc) {
    return `<div class="lab-votes">
      <div class="vote-grid" aria-hidden="true">${Array.from({ length: total }, (_, i) => `<span class="vote-dot" data-vote="${i < yes ? "yes" : "no"}">${i < yes ? "Yes" : "No"}</span>`).join("")}</div>
      <div class="lab-total"><strong>${yes} of ${total} said yes</strong><span>${esc(reveal)}</span></div>
    </div>`;
  }

  function packets({ segments }, esc) {
    return `<div class="lab-packets">
      ${segments.map(([heading, detail, tone = "neutral"]) => `<div class="lab-segment" data-tone="${tone}"><strong>${esc(heading)}</strong><span>${esc(detail)}</span></div>`).join("")}
    </div>`;
  }

  function sequence({ lines, shown, client = "Laptop" }, esc) {
    return `<div class="lab-sequence"><div class="lab-lanes"><strong>${esc(client)}</strong><strong>Server</strong></div>
      <ol>${lines.slice(0, shown).map(([direction, title, detail]) => `
        <li data-direction="${direction}"><div class="lab-wire" aria-hidden="true"></div>
          <strong>${esc(direction === "right" ? client + " to server" : "Server to " + client.toLowerCase())} · ${esc(title)}</strong>
          <span>${esc(detail)}</span></li>`).join("")}</ol></div>`;
  }

  function slots({ occupied, total }) {
    return `<div class="lab-slots">
      <div>${Array.from({ length: total }, (_, i) => `<span data-occupied="${i < occupied}">${i < occupied ? "Waiting" : "Open"}</span>`).join("")}</div>
      <strong>${occupied} of ${total} waiting spaces in use</strong></div>`;
  }

  function aggregate({ included, total, caption, reveal = false }, esc) {
    return `<div class="aggregate-visual">
      <div class="aggregate-rows">
        ${totalsCarts.map((cart, index) => {
          const present = included.includes(index);
          return `<div class="aggregate-row" data-included="${present}" data-revealed="${reveal && !present}">
            <strong>${esc(cart)}</strong><span>${present ? "Counted" : reveal ? "8 books revealed" : "Left out"}</span>
          </div>`;
        }).join("")}
      </div>
      <div class="aggregate-total"><span>Published total</span><strong>${total} books</strong><span>${esc(caption)}</span></div>
    </div>`;
  }

  function rules({ rows, active, status }, esc) {
    const finished = status.includes("stop");
    return `<div class="rule-visual">
      <p class="packet-card"><strong>Same packet</strong><span>Staff laptop to outside website · TCP · destination port 443</span></p>
      <ol class="rule-rows" aria-label="Firewall rules in evaluation order">
        ${rows.map(([action, condition, direction], index) => `<li data-match="${index === active ? status.split(" ")[0].toLowerCase() : ""}">
          <span class="rule-number" aria-hidden="true">${index + 1}</span>
          <div><strong>${esc(action)} · ${esc(condition)}</strong><span>${esc(direction)}</span></div>
          <span class="rule-status">${index === active ? `<span class="rule-chip">${esc(status)}</span>` : index < active ? "Skipped" : finished ? "Not reached" : "Waiting"}</span>
        </li>`).join("")}
      </ol>
    </div>`;
  }

  function path({ nodes, labels, active, focus, backward = false }, esc) {
    return `<div class="primer-route">
      <ol class="primer-path" aria-label="Walk through the devices" data-backward="${backward}">
        ${nodes.map(([kind, label, description], index) => `<li data-active="${index === active}">
          <span class="primer-symbol" data-kind="${esc(kind)}" aria-hidden="true"></span>
          <strong>${esc(label)}</strong><span>${esc(description)}</span>
          ${index < labels.length ? `<span class="primer-wire"><span>${esc(labels[index])}</span></span>` : ""}
        </li>`).join("")}
      </ol>
      <p class="primer-focus">${esc(focus)}</p>
    </div>`;
  }

  function record({ headers, rows, row, column, focus }, esc) {
    return `<div class="primer-record">
      <table aria-label="Records with the part to read highlighted">
        <thead><tr>${headers.map((label, index) => `<th scope="col" data-active="${row === undefined && column === index}">${esc(label)}</th>`).join("")}</tr></thead>
        <tbody>${rows.map((values, rowIndex) => `<tr>${values.map((value, columnIndex) => {
          const selected = (row === undefined || row === rowIndex) && (column === undefined || column === columnIndex);
          const tag = columnIndex === 0 ? "th" : "td";
          return `<${tag}${columnIndex === 0 ? ' scope="row"' : ""} data-active="${selected}">${esc(value)}</${tag}>`;
        }).join("")}</tr>`).join("")}</tbody>
      </table>
      <p class="primer-focus">${esc(focus)}</p>
    </div>`;
  }

  function layers({ outer, outerNote, inside, insideNote, protected: isProtected }, esc) {
    return `<figure class="primer-layers" aria-label="Visible delivery label and carried data">
      <div><strong>${esc(outer)}</strong><span>${esc(outerNote)}</span></div>
      <div data-protected="${isProtected}"><strong>${esc(inside)}</strong><span>${esc(insideNote)}</span></div>
    </figure>`;
  }

  const panels = { cards, table, votes, packets, sequence, slots, aggregate, rules, path, record, layers };

  function sceneMarkup(scene, esc) {
    return `<div class="lab-graphic">${panels[scene.kind](scene, esc)}</div>
      <p class="lab-reading"><strong>Read the picture</strong> ${esc(scene.explain)}</p>`;
  }

  function renderBoard(board, esc) {
    return `
      <section class="lab" id="visual-${board.id}">
        <h2 tabindex="-1">${esc(board.title)}</h2><p class="lab-intro">${esc(board.intro)}</p>
        <div class="lab-switch" role="group" aria-label="Choose a visual">
          ${board.scenes.map((scene, index) => `<button class="step-tab" type="button" data-lab-board="${board.id}" data-lab-step="${index}" aria-pressed="${index === 0}">${esc(scene.name)}</button>`).join("")}
        </div>
        <div class="lab-display" aria-live="polite">${sceneMarkup(board.scenes[0], esc)}</div>
        <details class="lab-check"><summary>Try a quick check</summary><p>${esc(board.check[0])}</p><details><summary>Show the answer</summary><p>${esc(board.check[1])}</p></details></details>
      </section>`;
  }

  function render(lesson, esc, starter = false) {
    return boards.filter((board) => board.lesson === lesson && Boolean(board.starter) === starter)
      .map((board) => renderBoard(board, esc)).join("");
  }

  function activate(button, esc) {
    const board = boards.find((b) => b.id === button.dataset.labBoard);
    const scene = board?.scenes[Number(button.dataset.labStep)];
    if (!scene) return;

    const root = button.closest(".lab");
    root.querySelectorAll("[data-lab-step]").forEach((choice) => {
      choice.setAttribute("aria-pressed", String(choice === button));
    });
    root.querySelector(".lab-display").innerHTML = sceneMarkup(scene, esc);
  }

  return { boards, render, renderBoard, activate };
})();
