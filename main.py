def on_button_pressed_a():
    if door_status == 0:
        Door_Open()
    elif door_status == 1:
        Door_Close()
input.on_button_pressed(Button.A, on_button_pressed_a)

def Door_Close():
    global door_status
    kitronik_motor_driver.motor_on(kitronik_motor_driver.Motors.MOTOR1,
        kitronik_motor_driver.MotorDirection.REVERSE,
        83)
    kitronik_motor_driver.motor_on(kitronik_motor_driver.Motors.MOTOR2,
        kitronik_motor_driver.MotorDirection.REVERSE,
        83)
    door_status = 0
    kitronik_motor_driver.motor_off(kitronik_motor_driver.Motors.MOTOR1)
    kitronik_motor_driver.motor_off(kitronik_motor_driver.Motors.MOTOR2)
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
door_status = 0
basic.show_leds("""
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    """)

def on_in_background():
    datalogger.log(datalogger.create_cv("", control.event_value()))
control.in_background(on_in_background)
