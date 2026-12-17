/* thpoff.c: job SF's transparent-huge-page arm (results section 342).
 *
 *   thpoff <command> [args...]
 *       Runs <command> with transparent huge pages disabled for it and every
 *       process it starts (prctl PR_SET_THP_DISABLE; the kernel keeps the flag
 *       across fork and exec). In SF it goes in front of numactl:
 *       thpoff numactl --localalloc phold ...
 *   thpoff --touch
 *       Maps 64 MB at a 2 MB boundary, writes it, and prints the THP-disable
 *       flag and the process's AnonHugePages (kB, /proc/self/smaps_rollup).
 *
 * The job checks on every node that "thpoff numactl --localalloc thpoff --touch"
 * prints anon_huge_kB=0, and records what "numactl --localalloc thpoff --touch"
 * prints (huge pages the node could give a new process).
 * Build: gcc -O2 -Wall -o thpoff thpoff.c
 */
#define _GNU_SOURCE
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/prctl.h>
#include <unistd.h>

#ifndef PR_SET_THP_DISABLE
#define PR_SET_THP_DISABLE 41
#endif
#ifndef PR_GET_THP_DISABLE
#define PR_GET_THP_DISABLE 42
#endif

static long anon_huge_kb(void) {
  FILE *f = fopen("/proc/self/smaps_rollup", "r");
  char line[256];
  long v = -1;
  if (!f) return -1;
  while (fgets(line, sizeof line, f))
    if (sscanf(line, "AnonHugePages: %ld", &v) == 1) break;
  fclose(f);
  return v;
}

int main(int argc, char **argv) {
  if (argc < 2) {
    fprintf(stderr, "usage: thpoff <command> [args...] | thpoff --touch\n");
    return 2;
  }
  if (strcmp(argv[1], "--touch") == 0) {
    size_t n = 64UL << 20, a = 2UL << 20;
    char *p = mmap(NULL, n + a, PROT_READ | PROT_WRITE, MAP_PRIVATE | MAP_ANONYMOUS, -1, 0);
    if (p == MAP_FAILED) { perror("thpoff: mmap"); return 1; }
    char *q = (char *)(((uintptr_t)p + a - 1) & ~(uintptr_t)(a - 1));
    memset(q, 1, n);
    printf("thp_disable=%d anon_huge_kB=%ld\n", prctl(PR_GET_THP_DISABLE, 0, 0, 0, 0), anon_huge_kb());
    return 0;
  }
  if (prctl(PR_SET_THP_DISABLE, 1, 0, 0, 0) != 0) { perror("thpoff: prctl(PR_SET_THP_DISABLE)"); return 1; }
  if (prctl(PR_GET_THP_DISABLE, 0, 0, 0, 0) != 1) { fprintf(stderr, "thpoff: the THP-disable flag did not take\n"); return 1; }
  execvp(argv[1], argv + 1);
  perror(argv[1]);
  return 127;
}
