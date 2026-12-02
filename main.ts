radio.onReceivedNumber(function (receivedNumber) {
    basic.showString("ERROR")
})
function Door_Open () {
    basic.showString("Welcome")
    kitronik_motor_driver.motorOn(kitronik_motor_driver.Motors.Motor1, kitronik_motor_driver.MotorDirection.Forward, 83)
    kitronik_motor_driver.motorOn(kitronik_motor_driver.Motors.Motor2, kitronik_motor_driver.MotorDirection.Forward, 83)
    door_status = 1
    basic.pause(5000)
    kitronik_motor_driver.motorOff(kitronik_motor_driver.Motors.Motor1)
    kitronik_motor_driver.motorOff(kitronik_motor_driver.Motors.Motor2)
}
input.onButtonPressed(Button.A, function () {
    Welcome_Animation += 1
    if (door_status == 0) {
        Door_Open()
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        basic.pause(5000)
        basic.clearScreen()
    } else if (door_status == 1) {
        Door_Close()
    } else {
        datalogger.log(datalogger.createCV("error", 1))
        radio.sendNumber(1)
    }
    Welcome_Animation += -1
})
function Door_Close () {
    kitronik_motor_driver.motorOn(kitronik_motor_driver.Motors.Motor1, kitronik_motor_driver.MotorDirection.Reverse, 83)
    kitronik_motor_driver.motorOn(kitronik_motor_driver.Motors.Motor2, kitronik_motor_driver.MotorDirection.Reverse, 83)
    basic.pause(5000)
    kitronik_motor_driver.motorOff(kitronik_motor_driver.Motors.Motor1)
    kitronik_motor_driver.motorOff(kitronik_motor_driver.Motors.Motor2)
    door_status = 0
}
function Light_Show () {
    Welcome_Animation += 1
    basic.clearScreen()
    basic.showIcon(IconNames.Heart)
    basic.pause(100)
    basic.showLeds(`
        . . . . .
        . # . # .
        # # # # #
        . # # # .
        . . # . .
        `)
    basic.pause(100)
    basic.showLeds(`
        . . . . .
        . . . . .
        . # . # .
        # # # # #
        . # # # .
        `)
    basic.pause(100)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . # . # .
        # # # # #
        `)
    basic.pause(100)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . # . # .
        `)
    basic.pause(100)
    basic.clearScreen()
    Welcome_Animation += -1
}
input.onButtonPressed(Button.AB, function () {
    Welcome_Animation += 1
    Door_Open()
    basic.pause(1000)
    Door_Close()
    Welcome_Animation += -1
})
input.onButtonPressed(Button.B, function () {
    Light_Show()
})
let distance = 0
let Welcome_Animation = 0
let door_status = 0
// Startup
radio.setGroup(1)
basic.showLeds(`
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    `)
basic.pause(1000)
// Loop 1: Welcome message when idle
basic.forever(function () {
    if (Welcome_Animation == 0 && door_status == 0) {
        basic.showString("Welcome")
        basic.pause(500)
    }
})
// Loop 2: Ultrasonic sensor automatic trigger
basic.forever(function () {
    distance = sonar.ping(
    DigitalPin.P1,
    DigitalPin.P2,
    PingUnit.Centimeters
    )
    // Trigger if someone is within 20cm (ignore 0 which means out-of-range)
    if (distance > 0 && distance <= 20 && door_status == 0) {
        Welcome_Animation += 1
        Door_Open()
        // Show full LED square while waiting for person to walk through
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        basic.pause(3000)
        basic.clearScreen()
        Door_Close()
        Welcome_Animation += -1
    }
    basic.pause(200)
})
