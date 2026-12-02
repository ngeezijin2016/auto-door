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
// Resume welcome text
input.onButtonPressed(Button.A, function () {
    Welcome_Animation += 1
    // Pause welcome text during door action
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
    // Added so the motors actually run to close the door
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
// Runs continuously in its own background fiber
basic.forever(function () {
    if (Welcome_Animation == 0) {
        basic.showString("Welcome")
        basic.pause(500)
    }
})
