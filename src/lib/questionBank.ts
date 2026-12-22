import type { InterviewTypeId } from "@/lib/interviewTypes";

export type CodeLanguage = "javascript" | "python" | "java" | "cpp";

export interface CodeQuestionConfig {
  starterCode: Record<CodeLanguage, string>;
  /** Full source with {{USER_CODE}} placeholder — runs and prints one PASS/FAIL line per test case. */
  harness: Record<CodeLanguage, string>;
  testCaseLabels: string[];
}

export interface Question {
  id: string;
  text: string;
  /** Key points a strong answer should hit — passed to the AI as the scoring rubric. */
  rubric: string[];
  /** DSA-style questions get a real multi-language code editor instead of voice/text. */
  code?: CodeQuestionConfig;
}

export const QUESTION_BANKS: Partial<Record<InterviewTypeId, Question[]>> = {
  hr: [
    {
      id: "hr-1",
      text: "Tell me about yourself.",
      rubric: [
        "Concise, structured summary — not a full life story",
        "Connects background/skills directly to the role being pursued",
        "Ends with a clear reason for interest in this opportunity",
      ],
    },
    {
      id: "hr-2",
      text: "Why do you want this role, and why this company?",
      rubric: [
        "Specific reasons tied to the actual company/role, not generic praise",
        "Shows they've done real research",
        "Connects their own goals to what the role offers",
      ],
    },
    {
      id: "hr-3",
      text: "Tell me about a time you disagreed with a teammate or manager. How did you handle it?",
      rubric: [
        "Uses a real, specific example (STAR: situation, task, action, result)",
        "Focuses on how they communicated, not just who was 'right'",
        "Shows a constructive resolution or lesson learned",
      ],
    },
    {
      id: "hr-4",
      text: "Tell me about a time you failed or made a mistake. What did you learn?",
      rubric: [
        "Owns the mistake honestly rather than deflecting blame",
        "Explains the concrete impact and what they did next",
        "Names a specific, believable lesson or changed behavior",
      ],
    },
    {
      id: "hr-5",
      text: "Describe a situation where you had to learn something new quickly under pressure.",
      rubric: [
        "Specific example with a real time constraint",
        "Describes their actual learning approach/process",
        "States the outcome clearly",
      ],
    },
    {
      id: "hr-6",
      text: "Where do you see yourself in the next few years, and how does this role fit into that?",
      rubric: [
        "Realistic, thought-out trajectory rather than a vague answer",
        "Ties their growth to what this specific role/company can offer",
        "Shows self-awareness about their own goals",
      ],
    },
  ],

  technical: [
    {
      id: "tech-1",
      text: "Explain the difference between synchronous and asynchronous code in JavaScript, and how the event loop handles it.",
      rubric: [
        "Mentions the call stack and task queue/microtask queue",
        "Uses a concrete example (setTimeout, promises, or async/await)",
        "Explains why async code doesn't block the rest of the program",
      ],
    },
    {
      id: "tech-2",
      text: "Walk me through what happens when you type a URL into the browser and press enter.",
      rubric: [
        "Mentions DNS resolution",
        "Mentions the TCP/TLS handshake and HTTP request",
        "Mentions the server processing the request and the browser rendering the response",
        "Gets the rough order of steps right",
      ],
    },
    {
      id: "tech-3",
      text: "What makes an API RESTful, and what are the common HTTP methods used for?",
      rubric: [
        "Mentions statelessness and resource-based URLs",
        "Maps GET/POST/PUT/DELETE (or PATCH) to CRUD operations correctly",
        "Mentions status codes or how clients know what happened",
      ],
    },
    {
      id: "tech-4",
      text: "What's the difference between SQL and NoSQL databases, and when would you choose one over the other?",
      rubric: [
        "Explains schema rigidity (SQL) vs flexibility (NoSQL)",
        "Mentions relationships/joins vs denormalized data",
        "Gives a concrete, sensible use-case for each rather than just definitions",
      ],
    },
    {
      id: "tech-5",
      text: "Explain how state management works in a frontend framework you've used, and why it matters.",
      rubric: [
        "Names a real mechanism (e.g. React state/hooks, Angular services/RxJS)",
        "Explains why uncontrolled state causes bugs or re-render issues",
        "Ideally references a real project they've built",
      ],
    },
    {
      id: "tech-6",
      text: "What is CORS, and why do browsers enforce it?",
      rubric: [
        "Mentions the same-origin policy",
        "Mentions preflight/OPTIONS requests for non-simple requests",
        "Explains how a server allows cross-origin access (headers)",
      ],
    },
    {
      id: "tech-7",
      text: "How would you secure user authentication in a web app you're building?",
      rubric: [
        "Mentions never storing plaintext passwords (hashing/salting)",
        "Mentions tokens or sessions (e.g. JWT) and HTTPS",
        "Can reference a real tool they've used (e.g. Firebase Auth, NextAuth, OAuth)",
      ],
    },
    {
      id: "tech-8",
      text: "Tell me about your Git branching workflow. How would you resolve a merge conflict?",
      rubric: [
        "Describes a real branching strategy (feature branches, PRs, etc.)",
        "Explains what actually causes a merge conflict",
        "Describes concrete steps to resolve one, ideally from real experience",
      ],
    },
  ],

  dsa: [
    {
      id: "dsa-1",
      text: "Two Sum: given an array of integers and a target, return the indices of the two numbers that add up to the target.",
      rubric: [
        "Identifies the brute-force O(n²) approach first, or goes straight to hashmap",
        "Arrives at the O(n) hashmap approach and explains why it's faster",
        "Code correctly handles the case with no valid pair",
        "States final time and space complexity correctly",
      ],
      code: {
        testCaseLabels: [
          "nums=[2,7,11,15], target=9",
          "nums=[3,2,4], target=6",
          "nums=[3,3], target=6",
        ],
        starterCode: {
          javascript: `function twoSum(nums, target) {
  // return the indices of the two numbers that add up to target

}`,
          python: `def two_sum(nums, target):
    # return the indices of the two numbers that add up to target
    pass`,
          java: `public static int[] twoSum(int[] nums, int target) {
    // return the indices of the two numbers that add up to target

}`,
          cpp: `vector<int> twoSum(vector<int>& nums, int target) {
    // return the indices of the two numbers that add up to target

}`,
        },
        harness: {
          javascript: `{{USER_CODE}}

const __tests = [
  {input:[[2,7,11,15],9], expected:[0,1]},
  {input:[[3,2,4],6], expected:[1,2]},
  {input:[[3,3],6], expected:[0,1]}
];
for (const t of __tests) {
  try {
    const got = twoSum(...t.input);
    const gotSorted = JSON.stringify([...got].sort((a,b)=>a-b));
    const expSorted = JSON.stringify([...t.expected].sort((a,b)=>a-b));
    console.log(gotSorted === expSorted ? "PASS" : \`FAIL: got \${JSON.stringify(got)} expected \${JSON.stringify(t.expected)}\`);
  } catch (e) {
    console.log("FAIL: error - " + e.message);
  }
}`,
          python: `{{USER_CODE}}

__tests = [
    ([[2,7,11,15],9], [0,1]),
    ([[3,2,4],6], [1,2]),
    ([[3,3],6], [0,1]),
]
for args, expected in __tests:
    try:
        got = two_sum(*args)
        if sorted(got) == sorted(expected):
            print("PASS")
        else:
            print(f"FAIL: got {got} expected {expected}")
    except Exception as e:
        print(f"FAIL: error - {e}")`,
          java: `import java.util.*;

public class Main {
    {{USER_CODE}}

    public static void main(String[] args) {
        Object[][] tests = {
            {new int[]{2,7,11,15}, 9, new int[]{0,1}},
            {new int[]{3,2,4}, 6, new int[]{1,2}},
            {new int[]{3,3}, 6, new int[]{0,1}}
        };
        for (Object[] t : tests) {
            int[] nums = (int[]) t[0];
            int target = (int) t[1];
            int[] expected = (int[]) t[2];
            try {
                int[] got = twoSum(nums, target);
                int[] gotSorted = got.clone(); Arrays.sort(gotSorted);
                int[] expSorted = expected.clone(); Arrays.sort(expSorted);
                if (Arrays.equals(gotSorted, expSorted)) {
                    System.out.println("PASS");
                } else {
                    System.out.println("FAIL: got " + Arrays.toString(got) + " expected " + Arrays.toString(expected));
                }
            } catch (Exception e) {
                System.out.println("FAIL: error - " + e.getMessage());
            }
        }
    }
}`,
          cpp: `#include <bits/stdc++.h>
using namespace std;

{{USER_CODE}}

int main() {
    vector<tuple<vector<int>, int, vector<int>>> tests = {
        {{2,7,11,15}, 9, {0,1}},
        {{3,2,4}, 6, {1,2}},
        {{3,3}, 6, {0,1}}
    };
    for (auto& t : tests) {
        vector<int> nums = get<0>(t);
        int target = get<1>(t);
        vector<int> expected = get<2>(t);
        try {
            vector<int> got = twoSum(nums, target);
            vector<int> gotSorted = got; sort(gotSorted.begin(), gotSorted.end());
            vector<int> expSorted = expected; sort(expSorted.begin(), expSorted.end());
            if (gotSorted == expSorted) {
                cout << "PASS" << endl;
            } else {
                cout << "FAIL: wrong values" << endl;
            }
        } catch (...) {
            cout << "FAIL: error thrown" << endl;
        }
    }
    return 0;
}`,
        },
      },
    },
    {
      id: "dsa-2",
      text: "Reverse a singly linked list.",
      rubric: [
        "Uses an iterative approach with prev/current pointers, or a correct recursive approach",
        "Correctly re-points node.next without losing the rest of the list",
        "Handles empty list and single-node list as edge cases",
        "States time and space complexity",
      ],
      code: {
        testCaseLabels: ["[1,2,3,4,5] → [5,4,3,2,1]", "[1,2] → [2,1]", "[] → []"],
        starterCode: {
          javascript: `class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function reverseList(head) {
  // return the new head of the reversed list

}`,
          python: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    # return the new head of the reversed list
    pass`,
          java: `static class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
    ListNode(int val, ListNode next) { this.val = val; this.next = next; }
}

public static ListNode reverseList(ListNode head) {
    // return the new head of the reversed list

}`,
          cpp: `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

ListNode* reverseList(ListNode* head) {
    // return the new head of the reversed list

}`,
        },
        harness: {
          javascript: `{{USER_CODE}}

function __buildList(arr) {
  let head = null, tail = null;
  for (const v of arr) {
    const node = new ListNode(v);
    if (!head) { head = node; tail = node; }
    else { tail.next = node; tail = node; }
  }
  return head;
}

function __toArray(head) {
  const arr = [];
  let curr = head;
  let guard = 0;
  while (curr && guard < 10000) {
    arr.push(curr.val);
    curr = curr.next;
    guard++;
  }
  return arr;
}

const __tests = [
  {input: [1,2,3,4,5], expected: [5,4,3,2,1]},
  {input: [1,2], expected: [2,1]},
  {input: [], expected: []}
];
for (const t of __tests) {
  try {
    const head = __buildList(t.input);
    const newHead = reverseList(head);
    const got = __toArray(newHead);
    console.log(JSON.stringify(got) === JSON.stringify(t.expected) ? "PASS" : \`FAIL: got \${JSON.stringify(got)} expected \${JSON.stringify(t.expected)}\`);
  } catch (e) {
    console.log("FAIL: error - " + e.message);
  }
}`,
          python: `{{USER_CODE}}

def __build_list(arr):
    head = None
    tail = None
    for v in arr:
        node = ListNode(v)
        if head is None:
            head = node
            tail = node
        else:
            tail.next = node
            tail = node
    return head

def __to_array(head):
    arr = []
    curr = head
    guard = 0
    while curr and guard < 10000:
        arr.append(curr.val)
        curr = curr.next
        guard += 1
    return arr

__tests = [
    ([1,2,3,4,5], [5,4,3,2,1]),
    ([1,2], [2,1]),
    ([], []),
]
for arr_in, expected in __tests:
    try:
        head = __build_list(arr_in)
        new_head = reverse_list(head)
        got = __to_array(new_head)
        print("PASS" if got == expected else f"FAIL: got {got} expected {expected}")
    except Exception as e:
        print(f"FAIL: error - {e}")`,
          java: `import java.util.*;

public class Main {
    {{USER_CODE}}

    static ListNode __buildList(int[] arr) {
        ListNode head = null, tail = null;
        for (int v : arr) {
            ListNode node = new ListNode(v);
            if (head == null) { head = node; tail = node; }
            else { tail.next = node; tail = node; }
        }
        return head;
    }

    static int[] __toArray(ListNode head) {
        List<Integer> list = new ArrayList<>();
        ListNode curr = head;
        int guard = 0;
        while (curr != null && guard < 10000) {
            list.add(curr.val);
            curr = curr.next;
            guard++;
        }
        int[] arr = new int[list.size()];
        for (int i = 0; i < list.size(); i++) arr[i] = list.get(i);
        return arr;
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new int[]{1,2,3,4,5}, new int[]{5,4,3,2,1}},
            {new int[]{1,2}, new int[]{2,1}},
            {new int[]{}, new int[]{}}
        };
        for (Object[] t : tests) {
            int[] arrIn = (int[]) t[0];
            int[] expected = (int[]) t[1];
            try {
                ListNode head = __buildList(arrIn);
                ListNode newHead = reverseList(head);
                int[] got = __toArray(newHead);
                System.out.println(Arrays.equals(got, expected) ? "PASS" : "FAIL: got " + Arrays.toString(got) + " expected " + Arrays.toString(expected));
            } catch (Exception e) {
                System.out.println("FAIL: error - " + e.getMessage());
            }
        }
    }
}`,
          cpp: `#include <bits/stdc++.h>
using namespace std;

{{USER_CODE}}

ListNode* __buildList(vector<int>& arr) {
    ListNode* head = nullptr; ListNode* tail = nullptr;
    for (int v : arr) {
        ListNode* node = new ListNode(v);
        if (!head) { head = node; tail = node; }
        else { tail->next = node; tail = node; }
    }
    return head;
}

vector<int> __toArray(ListNode* head) {
    vector<int> arr;
    ListNode* curr = head;
    int guard = 0;
    while (curr && guard < 10000) {
        arr.push_back(curr->val);
        curr = curr->next;
        guard++;
    }
    return arr;
}

int main() {
    vector<pair<vector<int>, vector<int>>> tests = {
        {{1,2,3,4,5}, {5,4,3,2,1}},
        {{1,2}, {2,1}},
        {{}, {}}
    };
    for (auto& t : tests) {
        try {
            ListNode* head = __buildList(t.first);
            ListNode* newHead = reverseList(head);
            vector<int> got = __toArray(newHead);
            cout << (got == t.second ? "PASS" : "FAIL: wrong answer") << endl;
        } catch (...) {
            cout << "FAIL: error thrown" << endl;
        }
    }
    return 0;
}`,
        },
      },
    },
    {
      id: "dsa-3",
      text: "Determine if a string is a valid palindrome, considering only alphanumeric characters and ignoring case.",
      rubric: [
        "Uses a two-pointer approach (or clearly explains an equivalent alternative)",
        "Correctly skips non-alphanumeric characters",
        "Correctly handles case-insensitivity",
        "Handles empty string and single-character edge cases",
      ],
      code: {
        testCaseLabels: [
          '"A man, a plan, a canal: Panama" → true',
          '"race a car" → false',
          '" " → true',
        ],
        starterCode: {
          javascript: `function isPalindrome(s) {
  // return true if s is a valid palindrome, ignoring
  // case and non-alphanumeric characters

}`,
          python: `def is_palindrome(s):
    # return True if s is a valid palindrome, ignoring
    # case and non-alphanumeric characters
    pass`,
          java: `public static boolean isPalindrome(String s) {
    // return true if s is a valid palindrome, ignoring
    // case and non-alphanumeric characters

}`,
          cpp: `bool isPalindrome(string s) {
    // return true if s is a valid palindrome, ignoring
    // case and non-alphanumeric characters

}`,
        },
        harness: {
          javascript: `{{USER_CODE}}

const __tests = [
  {input: ["A man, a plan, a canal: Panama"], expected: true},
  {input: ["race a car"], expected: false},
  {input: [" "], expected: true}
];
for (const t of __tests) {
  try {
    const got = isPalindrome(...t.input);
    console.log(got === t.expected ? "PASS" : \`FAIL: got \${got} expected \${t.expected}\`);
  } catch (e) {
    console.log("FAIL: error - " + e.message);
  }
}`,
          python: `import re
{{USER_CODE}}

__tests = [
    (["A man, a plan, a canal: Panama"], True),
    (["race a car"], False),
    ([" "], True),
]
for args, expected in __tests:
    try:
        got = is_palindrome(*args)
        print("PASS" if got == expected else f"FAIL: got {got} expected {expected}")
    except Exception as e:
        print(f"FAIL: error - {e}")`,
          java: `public class Main {
    {{USER_CODE}}

    public static void main(String[] args) {
        Object[][] tests = {
            {"A man, a plan, a canal: Panama", true},
            {"race a car", false},
            {" ", true}
        };
        for (Object[] t : tests) {
            String s = (String) t[0];
            boolean expected = (boolean) t[1];
            try {
                boolean got = isPalindrome(s);
                System.out.println(got == expected ? "PASS" : "FAIL: got " + got + " expected " + expected);
            } catch (Exception e) {
                System.out.println("FAIL: error - " + e.getMessage());
            }
        }
    }
}`,
          cpp: `#include <bits/stdc++.h>
using namespace std;

{{USER_CODE}}

int main() {
    vector<pair<string,bool>> tests = {
        {"A man, a plan, a canal: Panama", true},
        {"race a car", false},
        {" ", true}
    };
    for (auto& t : tests) {
        try {
            bool got = isPalindrome(t.first);
            cout << (got == t.second ? "PASS" : "FAIL: wrong answer") << endl;
        } catch (...) {
            cout << "FAIL: error thrown" << endl;
        }
    }
    return 0;
}`,
        },
      },
    },
    {
      id: "dsa-4",
      text: "Given the head of a linked list, determine if it contains a cycle.",
      rubric: [
        "Uses Floyd's slow/fast pointer technique, or clearly explains an equivalent alternative",
        "Explains why the fast pointer will eventually meet the slow pointer if a cycle exists",
        "Correctly returns false when there's no cycle",
        "States time and space complexity (ideally O(n) time, O(1) space)",
      ],
      code: {
        testCaseLabels: [
          "[3,2,0,-4], tail connects to index 1 → true",
          "[1,2], tail connects to index 0 → true",
          "[1], no cycle → false",
        ],
        starterCode: {
          javascript: `class ListNode {
  constructor(val, next = null) {
    this.val = val;
    this.next = next;
  }
}

function hasCycle(head) {
  // return true if the linked list has a cycle

}`,
          python: `class ListNode:
    def __init__(self, val, next=None):
        self.val = val
        self.next = next

def has_cycle(head):
    # return True if the linked list has a cycle
    pass`,
          java: `static class ListNode {
    int val;
    ListNode next;
    ListNode(int val) { this.val = val; }
}

public static boolean hasCycle(ListNode head) {
    // return true if the linked list has a cycle

}`,
          cpp: `struct ListNode {
    int val;
    ListNode* next;
    ListNode(int x) : val(x), next(nullptr) {}
};

bool hasCycle(ListNode* head) {
    // return true if the linked list has a cycle

}`,
        },
        harness: {
          javascript: `{{USER_CODE}}

function __buildListWithCycle(arr, pos) {
  const nodes = arr.map(v => new ListNode(v));
  for (let i = 0; i < nodes.length - 1; i++) nodes[i].next = nodes[i+1];
  if (pos >= 0 && nodes.length > 0) nodes[nodes.length - 1].next = nodes[pos];
  return nodes.length > 0 ? nodes[0] : null;
}

const __tests = [
  {input: [[3,2,0,-4], 1], expected: true},
  {input: [[1,2], 0], expected: true},
  {input: [[1], -1], expected: false}
];
for (const t of __tests) {
  try {
    const head = __buildListWithCycle(...t.input);
    const got = hasCycle(head);
    console.log(got === t.expected ? "PASS" : \`FAIL: got \${got} expected \${t.expected}\`);
  } catch (e) {
    console.log("FAIL: error - " + e.message);
  }
}`,
          python: `{{USER_CODE}}

def __build_list_with_cycle(arr, pos):
    nodes = [ListNode(v) for v in arr]
    for i in range(len(nodes) - 1):
        nodes[i].next = nodes[i+1]
    if pos >= 0 and len(nodes) > 0:
        nodes[-1].next = nodes[pos]
    return nodes[0] if nodes else None

__tests = [
    (([3,2,0,-4], 1), True),
    (([1,2], 0), True),
    (([1], -1), False),
]
for args, expected in __tests:
    try:
        head = __build_list_with_cycle(*args)
        got = has_cycle(head)
        print("PASS" if got == expected else f"FAIL: got {got} expected {expected}")
    except Exception as e:
        print(f"FAIL: error - {e}")`,
          java: `public class Main {
    {{USER_CODE}}

    static ListNode __buildListWithCycle(int[] arr, int pos) {
        ListNode[] nodes = new ListNode[arr.length];
        for (int i = 0; i < arr.length; i++) nodes[i] = new ListNode(arr[i]);
        for (int i = 0; i < arr.length - 1; i++) nodes[i].next = nodes[i+1];
        if (pos >= 0 && arr.length > 0) nodes[arr.length - 1].next = nodes[pos];
        return arr.length > 0 ? nodes[0] : null;
    }

    public static void main(String[] args) {
        Object[][] tests = {
            {new int[]{3,2,0,-4}, 1, true},
            {new int[]{1,2}, 0, true},
            {new int[]{1}, -1, false}
        };
        for (Object[] t : tests) {
            int[] arr = (int[]) t[0];
            int pos = (int) t[1];
            boolean expected = (boolean) t[2];
            try {
                ListNode head = __buildListWithCycle(arr, pos);
                boolean got = hasCycle(head);
                System.out.println(got == expected ? "PASS" : "FAIL: got " + got + " expected " + expected);
            } catch (Exception e) {
                System.out.println("FAIL: error - " + e.getMessage());
            }
        }
    }
}`,
          cpp: `#include <bits/stdc++.h>
using namespace std;

{{USER_CODE}}

ListNode* __buildListWithCycle(vector<int>& arr, int pos) {
    vector<ListNode*> nodes;
    for (int v : arr) nodes.push_back(new ListNode(v));
    for (int i = 0; i + 1 < (int)nodes.size(); i++) nodes[i]->next = nodes[i+1];
    if (pos >= 0 && !nodes.empty()) nodes.back()->next = nodes[pos];
    return nodes.empty() ? nullptr : nodes[0];
}

int main() {
    vector<int> arr1 = {3,2,0,-4};
    vector<int> arr2 = {1,2};
    vector<int> arr3 = {1};
    vector<tuple<vector<int>, int, bool>> tests = {
        {arr1, 1, true},
        {arr2, 0, true},
        {arr3, -1, false}
    };
    for (auto& t : tests) {
        vector<int> arr = get<0>(t);
        int pos = get<1>(t);
        bool expected = get<2>(t);
        try {
            ListNode* head = __buildListWithCycle(arr, pos);
            bool got = hasCycle(head);
            cout << (got == expected ? "PASS" : "FAIL: wrong answer") << endl;
        } catch (...) {
            cout << "FAIL: error thrown" << endl;
        }
    }
    return 0;
}`,
        },
      },
    },
    {
      id: "dsa-5",
      text: "Search for a target value in a sorted array that has been rotated at an unknown pivot.",
      rubric: [
        "Recognizes this needs a modified binary search, not a linear scan",
        "Correctly determines which half of the array is sorted at each step",
        "Handles duplicates or edge cases reasonably if raised",
        "States time complexity (should be O(log n))",
      ],
      code: {
        testCaseLabels: [
          "nums=[4,5,6,7,0,1,2], target=0 → 4",
          "nums=[4,5,6,7,0,1,2], target=3 → -1",
          "nums=[1], target=0 → -1",
        ],
        starterCode: {
          javascript: `function search(nums, target) {
  // nums is sorted but rotated at some unknown pivot
  // return the index of target, or -1 if not found

}`,
          python: `def search(nums, target):
    # nums is sorted but rotated at some unknown pivot
    # return the index of target, or -1 if not found
    pass`,
          java: `public static int search(int[] nums, int target) {
    // nums is sorted but rotated at some unknown pivot
    // return the index of target, or -1 if not found

}`,
          cpp: `int search(vector<int>& nums, int target) {
    // nums is sorted but rotated at some unknown pivot
    // return the index of target, or -1 if not found

}`,
        },
        harness: {
          javascript: `{{USER_CODE}}

const __tests = [
  {input:[[4,5,6,7,0,1,2],0], expected:4},
  {input:[[4,5,6,7,0,1,2],3], expected:-1},
  {input:[[1],0], expected:-1}
];
for (const t of __tests) {
  try {
    const got = search(...t.input);
    console.log(got === t.expected ? "PASS" : \`FAIL: got \${got} expected \${t.expected}\`);
  } catch (e) {
    console.log("FAIL: error - " + e.message);
  }
}`,
          python: `{{USER_CODE}}

__tests = [
    ([[4,5,6,7,0,1,2],0], 4),
    ([[4,5,6,7,0,1,2],3], -1),
    ([[1],0], -1),
]
for args, expected in __tests:
    try:
        got = search(*args)
        print("PASS" if got == expected else f"FAIL: got {got} expected {expected}")
    except Exception as e:
        print(f"FAIL: error - {e}")`,
          java: `import java.util.*;

public class Main {
    {{USER_CODE}}

    public static void main(String[] args) {
        Object[][] tests = {
            {new int[]{4,5,6,7,0,1,2}, 0, 4},
            {new int[]{4,5,6,7,0,1,2}, 3, -1},
            {new int[]{1}, 0, -1}
        };
        for (Object[] t : tests) {
            int[] nums = (int[]) t[0];
            int target = (int) t[1];
            int expected = (int) t[2];
            try {
                int got = search(nums, target);
                System.out.println(got == expected ? "PASS" : "FAIL: got " + got + " expected " + expected);
            } catch (Exception e) {
                System.out.println("FAIL: error - " + e.getMessage());
            }
        }
    }
}`,
          cpp: `#include <bits/stdc++.h>
using namespace std;

{{USER_CODE}}

int main() {
    vector<tuple<vector<int>, int, int>> tests = {
        {{4,5,6,7,0,1,2}, 0, 4},
        {{4,5,6,7,0,1,2}, 3, -1},
        {{1}, 0, -1}
    };
    for (auto& t : tests) {
        vector<int> nums = get<0>(t);
        int target = get<1>(t);
        int expected = get<2>(t);
        try {
            int got = search(nums, target);
            cout << (got == expected ? "PASS" : "FAIL: wrong answer") << endl;
        } catch (...) {
            cout << "FAIL: error thrown" << endl;
        }
    }
    return 0;
}`,
        },
      },
    },
    {
      id: "dsa-6",
      text: "When would you reach for BFS instead of DFS, and vice versa? Walk me through a concrete example of each.",
      rubric: [
        "Correctly explains BFS finds shortest path in unweighted graphs, DFS doesn't guarantee that",
        "Gives a real concrete example for each (not just definitions)",
        "Mentions the underlying data structure difference (queue vs stack/recursion)",
      ],
    },
  ],

  oop: [
    {
      id: "oop-1",
      text: "Explain the four pillars of OOP — encapsulation, abstraction, inheritance, and polymorphism — with a real example for each.",
      rubric: [
        "Defines each pillar correctly, not just naming them",
        "Gives a concrete example per pillar, not just textbook definitions",
        "Doesn't confuse abstraction with encapsulation (a common mix-up)",
      ],
    },
    {
      id: "oop-2",
      text: "What's the difference between method overloading and method overriding?",
      rubric: [
        "Overloading: same method name, different parameters, resolved at compile time",
        "Overriding: subclass redefines a parent's method, resolved at runtime",
        "Gives an example of each",
      ],
    },
    {
      id: "oop-3",
      text: "When would you choose composition over inheritance? Walk me through a real scenario.",
      rubric: [
        "Explains the 'is-a' vs 'has-a' distinction correctly",
        "Gives a concrete example where inheritance would cause problems (e.g. fragile base class, deep hierarchies)",
        "Shows they've actually made this trade-off in real code, not just recited the rule",
      ],
    },
    {
      id: "oop-4",
      text: "What is an interface (or abstract class), and why would you use one instead of just writing the logic directly?",
      rubric: [
        "Explains that it defines a contract without an implementation (or partial implementation)",
        "Explains the benefit — decoupling, testability, swappable implementations",
        "Can distinguish interface vs abstract class if the language they use has both",
      ],
    },
    {
      id: "oop-5",
      text: "Explain what SOLID stands for, and pick one principle to go deeper on with a real example.",
      rubric: [
        "Correctly names all five principles",
        "Picks one and explains it accurately, not just the acronym expansion",
        "Gives a concrete before/after example for the chosen principle",
      ],
    },
    {
      id: "oop-6",
      text: "Describe a class or module you've actually designed. What responsibilities did it have, and would you design it differently now?",
      rubric: [
        "References a real project rather than a hypothetical",
        "Shows clear thinking about single responsibility / class boundaries",
        "Shows honest reflection — willing to say what they'd change",
      ],
    },
  ],
};

export function getQuestionBank(typeId: string): Question[] | undefined {
  return QUESTION_BANKS[typeId as InterviewTypeId];
}
