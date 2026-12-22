// ==================== A 端（发起方） ====================

const pcA = new RTCPeerConnection({
  iceServers: [],
});
const channelA = pcA.createDataChannel("data");
const offer = await pcA.createOffer();
await pcA.setLocalDescription(offer);
// Send pcA.localDescription by websocket or http or others

// ==================== B 端（应答方） ====================
const pcB = new RTCPeerConnection({
  iceServers: [],
});
await pcB.setRemoteDescription(pcA.localDescription!);
const answer = await pcB.createAnswer();
await pcB.setLocalDescription(answer);

// ==================== A 端继续 ====================

// When pcB.localDescription recived
await pcA.setRemoteDescription(pcB.localDescription!);

// ==================== 双方 ICE Candidate 交换 ====================

let candidateFromA: RTCIceCandidateInit;
let candidateFromB: RTCIceCandidateInit;

pcA.onicecandidate = (e) => {
  // Mock send candidateFromA by ws
  candidateFromA = e.candidate!;
};

pcB.onicecandidate = (e) => {
  // Mock send candidateFromB by ws
  candidateFromB = e.candidate!;
};

// 10. A 添加 B 的 Candidate
// Mock recive candidateFromB by ws
await pcA.addIceCandidate(candidateFromB!);

// 11. B 添加 A 的 Candidate
// Mock recive candidateFromA by ws
await pcB.addIceCandidate(candidateFromA!);

export const Component = () => {
  return <></>;
};
