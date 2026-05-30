const mongoose = require("mongoose");
require("dotenv").config();
const Question = require("./models/Question");




//OS QUESTIONS
const osQuestions = [
  // 7 easy
  {
    topic: "OS",
    difficulty: "easy",
    title: "If someone says the operating system is just an interface between user and hardware, how would you explain what that really means in practice?",
    description: "A strong answer should connect the OS to process management, memory management, files, scheduling, and hardware abstraction.",
  },
  {
    topic: "OS",
    difficulty: "easy",
    title: "What is the difference between a process and a thread, and why does that distinction matter when designing scalable applications?",
    description: "Look for discussion of memory space, execution units, overhead, and concurrency implications.",
  },
  {
    topic: "OS",
    difficulty: "easy",
    title: "How would you explain context switching to someone who has written code but never studied operating systems deeply?",
    description: "The candidate should describe CPU switching between tasks, saved state, overhead, and why excessive switching hurts performance.",
  },
  {
    topic: "OS",
    difficulty: "easy",
    title: "What is CPU scheduling, and why is choosing the wrong scheduling strategy a real system problem rather than just an exam topic?",
    description: "Expect practical discussion of responsiveness, fairness, throughput, and waiting time.",
  },
  {
    topic: "OS",
    difficulty: "easy",
    title: "What is deadlock, and how would you explain it using a real-world analogy and then connect it back to operating systems?",
    description: "A strong answer should make the concept intuitive while still mentioning resource waiting and circular dependency.",
  },
  {
    topic: "OS",
    difficulty: "easy",
    title: "What is paging, and how does it help the operating system manage memory more effectively?",
    description: "Look for explanation of pages, frames, non-contiguous allocation, and reduced external fragmentation.",
  },
  {
    topic: "OS",
    difficulty: "easy",
    title: "Why do modern operating systems use virtual memory, and what problem would arise if every process had to fit entirely in physical memory?",
    description: "The candidate should discuss isolation, larger address space illusion, multiprogramming, and efficient memory use.",
  },

  // 15 medium
  {
    topic: "OS",
    difficulty: "medium",
    title: "Compare FCFS, SJF, Round Robin, and Priority scheduling. In what kinds of systems would each make sense, and what tradeoffs would you expect?",
    description: "A strong answer should compare fairness, throughput, response time, starvation risk, and practical usage contexts.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "What is starvation in scheduling, and how does aging help solve it without completely changing the scheduler?",
    description: "Look for clear explanation of starvation, unfairness, and gradual priority adjustment.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "If a system suddenly becomes slow because it spends too much time moving pages in and out of memory, how would you explain thrashing?",
    description: "The candidate should connect thrashing to high page-fault rate, insufficient memory, and poor performance.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "What is a page fault, and why is it not always an error even though the term sounds like something went wrong?",
    description: "Expect explanation of valid page loading behavior versus invalid memory access.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "How would you explain semaphores to someone who understands programming but struggles with concurrency problems?",
    description: "A good answer should discuss signaling, synchronization, mutual exclusion, and common mistakes.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "What is a race condition, and how would you explain why these bugs are often difficult to reproduce and debug?",
    description: "Strong answers should connect race conditions to nondeterministic interleavings and shared state access.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "Suppose two threads need to safely update shared data. How would you decide whether to use a mutex, semaphore, or some other synchronization mechanism?",
    description: "The candidate should compare tools instead of giving a one-size-fits-all answer.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "What is the producer-consumer problem, and why is it such a common example in concurrency interviews?",
    description: "Look for bounded buffer reasoning, synchronization, waiting conditions, and real system analogies.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "How would you explain the difference between user mode and kernel mode, and why is that separation critical for system stability?",
    description: "A strong answer should mention privilege levels, protected instructions, and fault isolation.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "What is fragmentation in memory management, and why do different allocation strategies struggle with it in different ways?",
    description: "Expect explanation of internal vs external fragmentation and practical consequences.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "What happens during process creation, and how does the operating system set up a process before it starts executing user code?",
    description: "The candidate should discuss address space, PCB, registers, resources, and scheduling readiness.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "If an interviewer asks what happens when you execute a program, how would you connect file loading, memory allocation, and process scheduling into one coherent answer?",
    description: "Look for end-to-end operating system understanding rather than isolated terms.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "How would you compare kernel threads and user threads from the perspective of performance, control, and operating system involvement?",
    description: "Strong answers should discuss scheduling, blocking behavior, overhead, and runtime tradeoffs.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "Why is synchronization not just about preventing corruption, but also about preserving correctness and predictability in concurrent systems?",
    description: "The candidate should discuss ordering, invariants, and logical correctness, not just crashes.",
  },
  {
    topic: "OS",
    difficulty: "medium",
    title: "Suppose a system has multiple processes competing for CPU, memory, and I/O. How does the OS balance fairness and efficiency across all of them?",
    description: "Look for a systems-level answer covering scheduling, priorities, blocking, and resource management.",
  },

  // 8 hard
  {
    topic: "OS",
    difficulty: "hard",
    title: "Can you explain Banker’s algorithm not as a memorized procedure, but as a way of reasoning about safe and unsafe allocation states?",
    description: "A strong answer should show intuition about deadlock avoidance and why knowing future resource needs matters.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "What is the difference between deadlock prevention, avoidance, and detection, and how would you decide which approach is realistic in a production system?",
    description: "Expect comparison of guarantees, overhead, assumptions, and practicality.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "How would you explain copy-on-write, and why is it such an elegant optimization in modern operating systems?",
    description: "The candidate should connect it to process forking, memory efficiency, and delayed copying.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "What is a TLB, and why can address translation performance become a major bottleneck without it?",
    description: "A strong answer should explain virtual-to-physical translation cost and the role of caching page-table lookups.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "If physical memory is large and address spaces are even larger, why are multi-level page tables necessary, and what tradeoffs do they introduce?",
    description: "Look for memory efficiency reasoning, sparse address spaces, and added lookup complexity.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "How would you reason about file-system design choices such as inode-based metadata, block allocation, and crash recovery?",
    description: "The candidate should connect file-system structures to performance, consistency, and recoverability.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "In a highly concurrent system, how do lock contention and context switching together affect performance, and how would you recognize that in practice?",
    description: "Strong answers should discuss throughput collapse, waiting, profiling symptoms, and scaling limits.",
  },
  {
    topic: "OS",
    difficulty: "hard",
    title: "Suppose an application is CPU-light but still feels slow under load. How would you reason about whether the bottleneck is scheduling, memory, locking, or I/O waits?",
    description: "Expect a systematic operating-systems-level diagnostic answer, not just one guess.",
  },
];


// CN QUESTIONS




async function seedQuestions() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Question.deleteMany({ topic: "OS" });
    await Question.insertMany(osQuestions);

    const count = await Question.countDocuments({ topic: "OS" });

    console.log("OS questions inserted successfully.");
    console.log({
      topic: "OS",
      totalInserted: count,
      easy: osQuestions.filter((q) => q.difficulty === "easy").length,
      medium: osQuestions.filter((q) => q.difficulty === "medium").length,
      hard: osQuestions.filter((q) => q.difficulty === "hard").length,
    });

    process.exit(0);
  } catch (error) {
    console.error("Error seeding questions:", error);
    process.exit(1);
  }
}

seedQuestions();




