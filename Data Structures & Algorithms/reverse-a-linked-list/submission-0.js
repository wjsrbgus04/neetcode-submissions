/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {ListNode}
     */
    reverseList(head) {
      let prev = null;      // 이전 노드 (처음엔 아무것도 없으니 null)
      let current = head;   // 현재 노드 (head부터 시작)
 
      while (current !== null) {
        const next = current.next;  // 1. 다음 노드를 미리 저장 (안 하면 잃어버림)
        current.next = prev;        // 2. 현재 노드의 화살표를 뒤로 뒤집기
        prev = current;             // 3. prev를 한 칸 전진
        current = next;             // 4. current를 한 칸 전진
      }
 
      return prev;
    }
}
