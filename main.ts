radio.onReceivedNumber(function (receivedNumber) {
    basic.showString("ERROR")
})
input.onButtonPressed(Button.A, function () {
    if (door_status == 0) {
        Door_Open()
        basic.showLeds(`
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            # # # # #
            `)
        basic.pause(200)
        basic.clearScreen()
    } else if (door_status == 1) {
        Door_Close()
    } else {
        datalogger.log(datalogger.createCV("", 1))
        radio.sendNumber(1)
    }
})
function Light_Show () {
    basic.showIcon(IconNames.Heart)
    basic.pause(200)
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
}
function Door_Close () {
    kitronik_motor_driver.motorOn(kitronik_motor_driver.Motors.Motor1, kitronik_motor_driver.MotorDirection.Reverse, 83)
    kitronik_motor_driver.motorOn(kitronik_motor_driver.Motors.Motor2, kitronik_motor_driver.MotorDirection.Reverse, 83)
    door_status = 0
    kitronik_motor_driver.motorOff(kitronik_motor_driver.Motors.Motor1)
    kitronik_motor_driver.motorOff(kitronik_motor_driver.Motors.Motor2)
}
input.onButtonPressed(Button.B, function () {
    Light_Show()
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
let door_status = 0
basic.showLeds(`
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    # # # # #
    `)
while (true) {
    basic.showString("Welcome")
    if (input.buttonIsPressed(Button.AB)) {
        Door_Open()
        basic.pause(100)
        Door_Close()
    }
}
control.inBackground(function () {
    datalogger.log(datalogger.createCV("", control.eventValue()))
})
