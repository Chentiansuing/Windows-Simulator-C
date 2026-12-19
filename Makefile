# Windows Simulator C Edition - Makefile (MinGW-w64 / gcc)
# Build:  make            -> simulator.exe (windowed)
#         make debug      -> simulator_debug.exe (console for logs)
#         make clean

CC      ?= gcc
CFLAGS  += -std=c99 -Wall -Wextra -Os
LDLIBS  += -lcomctl32 -luser32 -lgdi32 -lkernel32 -lshell32 -liphlpapi -lws2_32

SRCS = src/main.c src/theme.c src/util.c src/shell.c src/startmenu.c \
       src/app_host.c src/apps_basic.c src/apps_files.c src/apps_tools.c \
       src/apps_media.c src/launcher.c
OBJS = $(SRCS:.c=.o)

INC = -Iinclude

.PHONY: all debug clean run

all: simulator.exe

simulator.exe: $(OBJS)
	$(CC) $(CFLAGS) -mwindows $(OBJS) -o $@ $(LDLIBS)

debug: $(OBJS)
	$(CC) $(CFLAGS) $(OBJS) -o simulator_debug.exe $(LDLIBS)

%.o: %.c
	$(CC) $(CFLAGS) $(INC) -c $< -o $@

run: simulator.exe
	./simulator.exe

clean:
	rm -f $(OBJS) simulator.exe simulator_debug.exe
