
import pygame
import random
import sys

# Initialize pygame
pygame.init()

# Screen settings
WIDTH = 800
HEIGHT = 600
screen = pygame.display.set_mode((WIDTH, HEIGHT))
pygame.display.set_caption("Monkey Banana Catcher 🐵")

clock = pygame.time.Clock()

# Fonts
font = pygame.font.SysFont("Arial", 30, bold=True)
big_font = pygame.font.SysFont("Arial", 55, bold=True)

# Colors
WHITE = (255, 255, 255)
BLACK = (0, 0, 0)
GREEN = (34, 139, 34)
DARK_GREEN = (20, 100, 20)
BROWN = (139, 69, 19)
YELLOW = (255, 220, 0)
RED = (220, 30, 30)

# Game settings
monkey_width = 70
monkey_height = 70
monkey_x = WIDTH // 2
monkey_y = HEIGHT - 100
monkey_speed = 7

banana_width = 30
banana_height = 35
banana_x = random.randint(0, WIDTH - banana_width)
banana_y = -50
banana_speed = 5

score = 0
lives = 3
level = 1

game_over = False
paused = False

# Create monkey rectangle
monkey = pygame.Rect(
    monkey_x, monkey_y,
    monkey_width, monkey_height
)

# Create banana rectangle
banana = pygame.Rect(
    banana_x, banana_y,
    banana_width, banana_height
)


def draw_text(text, font_style, color, x, y):
    image = font_style.render(text, True, color)
    screen.blit(image, (x, y))


def reset_banana():
    banana.x = random.randint(0, WIDTH - banana_width)
    banana.y = -50


def restart_game():
    global score, lives, level
    global banana_speed, game_over, paused

    score = 0
    lives = 3
    level = 1
    banana_speed = 5
    monkey.x = WIDTH // 2
    game_over = False
    paused = False
    reset_banana()


def draw_game():
    # Background
    screen.fill(GREEN)

    # Ground
    pygame.draw.rect(
        screen, DARK_GREEN,
        (0, HEIGHT - 30, WIDTH, 30)
    )

    # Monkey
    pygame.draw.rect(
        screen, BROWN, monkey,
        border_radius=15
    )

    # Monkey face
    pygame.draw.circle(
        screen, (255, 200, 150),
        (monkey.centerx, monkey.centery),
        22
    )

    pygame.draw.circle(
        screen, BLACK,
        (monkey.centerx - 8, monkey.centery - 5), 3
    )

    pygame.draw.circle(
        screen, BLACK,
        (monkey.centerx + 8, monkey.centery - 5), 3
    )

    # Banana
    pygame.draw.ellipse(
        screen, YELLOW, banana
    )

    # Score and lives
    draw_text(f"Score: {score}", font, WHITE, 20, 20)
    draw_text(f"Lives: {lives}", font, WHITE, 20, 60)
    draw_text(f"Level: {level}", font, WHITE, 20, 100)


# Main game loop
running = True

while running:

    clock.tick(60)

    for event in pygame.event.get():

        if event.type == pygame.QUIT:
            running = False

        if event.type == pygame.KEYDOWN:

            if event.key == pygame.K_ESCAPE:
                running = False

            if event.key == pygame.K_p and not game_over:
                paused = not paused

            if event.key == pygame.K_r and game_over:
                restart_game()

    if not game_over and not paused:

        # Monkey movement
        keys = pygame.key.get_pressed()

        if keys[pygame.K_LEFT]:
            monkey.x -= monkey_speed

        if keys[pygame.K_RIGHT]:
            monkey.x += monkey_speed

        # Keep monkey inside screen
        monkey.x = max(
            0, min(monkey.x, WIDTH - monkey_width)
        )

        # Banana falling
        banana.y += banana_speed

        # Collision detection
        if monkey.colliderect(banana):

            score += 10
            reset_banana()

            # Increase level
            level = (score // 50) + 1
            banana_speed = 5 + (level - 1) * 0.8

        # Missed banana
        if banana.y > HEIGHT:

            lives -= 1
            reset_banana()

            if lives <= 0:
                game_over = True

    # Draw everything
    draw_game()

    if paused and not game_over:

        draw_text(
            "GAME PAUSED",
            big_font, YELLOW, 230, 250
        )

        draw_text(
            "Press P to Continue",
            font, WHITE, 285, 330
        )

    if game_over:

        pygame.draw.rect(
            screen, BLACK,
            (150, 180, 500, 250),
            border_radius=20
        )

        draw_text(
            "GAME OVER!",
            big_font, RED, 240, 210
        )

        draw_text(
            f"Final Score: {score}",
            font, WHITE, 300, 290
        )

        draw_text(
            "Press R to Restart",
            font, YELLOW, 275, 350
        )

    pygame.display.flip()

pygame.quit()
sys.exit()
