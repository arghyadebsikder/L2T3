The list behind /simulations/. One line for each simulation:
name of the block | address | title | what it does | extra search words | settings for its own page (optional)
The subject, Mid or Final and the lesson link are found by the build. A new simulation in a lesson needs a line here.

num | base-converter | Base converter | Change a number from any base to any other, with the full working | number system binary octal decimal hex conversion
comp | complement-subtraction | Subtract with complements | M − N with the r’s and (r−1)’s complement, in any base | 1's 2's 9's 10's complement borrow
parity | parity-generator | Parity generator | Tap the data bits and watch the even and odd parity bit | error even odd
gate | logic-gates | Gate explorer | Switch the inputs of NOT, AND, OR, NAND, NOR, XOR and XNOR | truth table
expr | expression-lab | Boolean expression lab | Type an expression: truth table, minterms, maxterms and canonical forms | boolean algebra sop pos simplify
kmap | k-map-solver | K-map solver | Fill a map with 2, 3 or 4 variables and see the groups and the answer | karnaugh minimise don't care sop pos
addsub | adder-subtractor | 4-bit adder-subtractor | Add or subtract two numbers and follow every carry | full adder ripple carry
prio | priority-encoder | Priority encoder | Put the inputs in any order of priority and get the table and equations | encoder valid bit
muxf | mux-function | Function with a MUX | Choose minterms and select lines and get every MUX input | multiplexer implementation table
ffw | flip-flop-waveform | Flip-flop waveform trainer | Draw the inputs of a JK, SR, D or T flip-flop and check Q | timing diagram clock edge latch
cdes | counter-designer | Synchronous counter designer | Any MOD number, with excitation table, K-maps and equations | mod-7 mod-10 up counter jk t flip-flop
sreg | shift-register | Shift register table | SISO, SIPO, PISO, PIPO, ring and Johnson, one clock pulse at a time | serial parallel
chip | chip-wiring | Wire a 74xx chip | Choose the pins yourself until the LED works | trainer board ic 7400 7402 7404 7408 7432 7486 pin diagram lab | t=7408,7432,7404,7400,7402,7486
duplex | data-flow | Simplex, half-duplex, full-duplex | See who may send, and when | transmission mode
topo | network-topology | Break a network | Build a mesh, star, bus or ring, then make a cable or device fail | topology cables ports
encap | encapsulation | Encapsulation | Follow one message down and up the seven layers | osi model header trailer
hops | address-hops | Which address changes? | Step a packet through two routers and watch its three addresses | tcp ip mac logical physical port
sine | sine-wave | Shape a sine wave | Change amplitude, frequency and phase, in time and in frequency | period signal
compose | composite-signal | Composite signal | Add sine waves until they become a square wave | harmonics bandwidth fourier
db | decibel-chain | Decibel chain | Put amplifiers and losses in a row and find the output power | db attenuation power
rate | nyquist-shannon | Nyquist and Shannon | Find how fast a channel can go | data rate limit capacity snr levels
delay | latency | Latency calculator | Propagation, transmission and queuing time of one message | delay bandwidth
code | line-coding | Line coding playground | Draw your bits in any scheme, from NRZ to HDB3 | manchester ami mlt-3 b8zs 2b1q rz
pcm | pcm | PCM: sample, quantize, encode | Change the samples and the bits and see the codes | pulse code modulation quantization nyquist
dm | delta-modulation | Delta modulation | Change the step and watch the staircase follow the signal | dm slope overload granular noise
serial | serial-transmission | Asynchronous or synchronous | Send a word and count the extra bits | start bit stop bit
mcalc | bandwidth-calculator | Bit rate, baud rate, bandwidth | Calculate them for any number of levels | ask fsk psk qam modulation
keying | ask-fsk-psk | ASK, FSK, PSK, QPSK | See your own bits as a signal | digital to analog modulation shift keying
constel | constellation | Constellation diagram | Tap a point and read its amplitude, phase and bits | qam psk 16-qam 8-qam
amfm | am-fm-pm | AM, FM and PM | Change the signal and compare the three modulated waves | analog to analog modulation bandwidth
fdm | fdm-planner | FDM planner | Fit channels and guard bands into a link | frequency division multiplexing
tdmc | tdm-calculator | Synchronous TDM calculator | Frame size, frame rate, duration and link bit rate | time division multiplexing sync bit
tdmn | tdm-names | Interleave four names | Type names and see every frame of the multiplexer | tdm empty slot interleaving
hd | hamming-distance | Hamming distance | Type a code and find dmin, and what it can detect or correct | error detection correction
par2 | two-dimensional-parity | Two-dimensional parity | Damage any bit and see which row and column complain | 2d parity error
hamm | hamming-code | Hamming code | Build the codeword step by step, damage a bit and correct it | error correction parity bits
crcs | crc-calculator | CRC calculator | The full division for the sender and the receiver | cyclic redundancy check divisor polynomial
cksum | checksum | Checksum | Sender and receiver side by side, with wrapping | internet checksum one's complement
backoff | backoff-time | Backoff time | Pick an attempt and a random number and get the waiting time | aloha random access binary exponential
aloc | aloha-throughput | ALOHA throughput | Load and throughput of pure and slotted ALOHA | random access vulnerable time
aloha | aloha-collisions | Watch the collisions | Four stations send at random and some frames collide | pure slotted aloha random access
token | token-passing | Token passing | Move the token around the ring and let stations send | controlled access ring
cdma | cdma | CDMA with four stations | Encode, add and decode with chip codes | walsh channelization code division
info | information-types | Which type of information? | A quiz: operational, tactical, strategic or statutory | quiz level of management
cycle | life-cycle | System life cycle | Walk through the nine steps | sdlc requirement feasibility
npv | payback-npv | Payback and NPV calculator | Costs, benefits, payback period and present values by year | cost benefit feasibility interest rate
pertlab | pert-cpm | Critical path lab | Forward and backward pass, network and Gantt chart of any plan | pert cpm network slack float gantt crash | view=net plan=Fall_26
testtype | system-tests | Which system test is it? | A quiz on functionality, performance, stress and the others | quiz testing reliability
bva | boundary-values | Boundary value helper | Give a range and get the best test values | test case testing
dos | ddos | Flood a server | Add attacking computers, servers and a filter | ddos denial of service attack security
attack | cyber-attacks | Which attack is it? | A quiz on phishing, pharming, spyware and the others | quiz cyber crime security
strings | strings | Strings of length n | Every string over your alphabet, for any length | power of an alphabet sigma
subset | nfa-to-dfa | NFA to DFA | Subset construction, one row at a time | dfa conversion table
relang | re-strings | Which strings match? | Type a regular expression and see every string up to length 4 | regex language
re | re-to-nfa | Regular expression to NFA | Get the machine of an expression and run a string on it | regex thompson epsilon
elim | state-elimination | State elimination | Remove states in any order until only the expression is left | dfa to re regular expression gnfa
deriv | parse-tree | Derivation and parse tree | Leftmost and rightmost derivation beside the tree, for any grammar | cfg ambiguity ambiguous | p=ex set=ex,un,eq,big,f26,s26,f25
simplify | simplify-grammar | Simplify a grammar | Remove ε, unit and useless rules, then go to CNF | cfg chomsky normal form null production
cyk | cyk | CYK table | Test a string with a CNF grammar, row by row | membership parsing
mlab | pda-lab | PDA lab | Write your own pushdown automaton and run strings on it | stack pushdown automata
mlab:tm | turing-machine-lab | Turing machine lab | Write your own Turing machine and watch the tape | tm tape head
pump | pumping-lemma | Pumping lemma game: regular | Split the string, pump it and see it leave the language | not regular proof xyz
pump:cfl | pumping-lemma-cfl | Pumping lemma game: context-free | Choose u v x y z and pump v and y | not context-free proof uvxyz
