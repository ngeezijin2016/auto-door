def on_received_number(receivedNumber):
    basic.show_string("ERROR")
radio.on_received_number(on_received_number)

def on_button_pressed_a():
    global Welcome_Animation
    Welcome_Animation += 1
    if door_status == 0:
        Door_Open()
        basic.show_leds("""
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            """)
        basic.pause(5000)
        basic.clear_screen()
    elif door_status == 1:
        Door_Close()
    else:
        datalogger.log(datalogger.create_cv("error", 1))
        radio.send_number(1)
    Welcome_Animation += -1
input.on_button_pressed(Button.A, on_button_pressed_a)

def on_button_pressed_b():
    Light_Show()
input.on_button_pressed(Button.B, on_button_pressed_b)

def on_button_pressed_ab():
    global Welcome_Animation
    Welcome_Animation += 1
    Door_Open()
    basic.pause(1000)
    Door_Close()
    Welcome_Animation += -1
input.on_button_pressed(Button.AB, on_button_pressed_ab)

def Light_Show():
    global Welcome_Animation
    Welcome_Animation += 1
    basic.clear_screen()
    basic.show_icon(IconNames.HEART)
    basic.pause(100)
    basic.show_leds("""
        . . . . .
        . # . # .
        # # # # #
        . # # # .
        . . # . .
        """)
    basic.pause(100)
    basic.show_leds("""
        . . . . .
        . . . . .
        . # . # .
        # # # # #
        . # # # .
        """)
    basic.pause(100)
    basic.show_leds("""
        . . . . .
        . . . . .
        . . . . .
        . # . # .
        # # # # #
        """)
    basic.pause(100)
    basic.show_leds("""
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . # . # .
        """)
    basic.pause(100)
    basic.clear_screen()
    Welcome_Animation += -1

def Door_Open():
    global door_status
    basic.show_string("Welcome")
    kitronik_motor_driver.motor_on(kitronik_motor_driver.Motors.MOTOR1,
        kitronik_motor_driver.MotorDirection.FORWARD,
        83)
    kitronik_motor_driver.motor_on(kitronik_motor_driver.Motors.MOTOR2,
        kitronik_motor_driver.MotorDirection.FORWARD,
        83)
    door_status = 1
    basic.pause(5000)
    kitronik_motor_driver.motor_off(kitronik_motor_driver.Motors.MOTOR1)
    kitronik_motor_driver.motor_off(kitronik_motor_driver.Motors.MOTOR2)

def Door_Close():
    global door_status
    kitronik_motor_driver.motor_on(kitronik_motor_driver.Motors.MOTOR1,
        kitronik_motor_driver.MotorDirection.REVERSE,
        83)
    kitronik_motor_driver.motor_on(kitronik_motor_driver.Motors.MOTOR2,
        kitronik_motor_driver.MotorDirection.REVERSE,
        83)
    basic.pause(5000)
    kitronik_motor_driver.motor_off(kitronik_motor_driver.Motors.MOTOR1)
    kitronik_motor_driver.motor_off(kitronik_motor_driver.Motors.MOTOR2)
    door_status = 0

# Startup
radio.set_group(1)
door_status = 0
Welcome_Animation = 0
distance = 0
basic.show_leds("""
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    """)
basic.pause(1000)

# Loop 1: Welcome message when idle
def on_forever():
    if Welcome_Animation == 0 and door_status == 0:
        basic.show_string("Welcome")
        basic.pause(500)
basic.forever(on_forever)

# Loop 2: Ultrasonic sensor automatic trigger
def on_forever2():
    global distance, Welcome_Animation
    distance = sonar.ping(DigitalPin.P1, DigitalPin.P2, PingUnit.CENTIMETERS)
    
    # Trigger if someone is within 20cm (ignore 0 which means out-of-range)
    if distance > 0 and distance <= 20 and door_status == 0:
        Welcome_Animation += 1
        Door_Open()
        # Show full LED square while waiting for person to walk through
        basic.show_leds("""
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            """)
        basic.pause(3000)
        basic.clear_screen()
        Door_Close()
        Welcome_Animation += -1
    basic.pause(200)
basic.forever(on_forever2)